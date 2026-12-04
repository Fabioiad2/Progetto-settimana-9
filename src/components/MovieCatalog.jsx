import { Component } from "react"
import { COMMENTS_URL, authHeaders, omdbSearchUrl } from "../config"
import ModalReview from "./ModalReview"
import MovieCategory from "./MovieCategory"
import { FormSelect, Spinner } from "react-bootstrap"

const CATALOG_REQUEST = 'catalog'
const ALL_COLLECTIONS = 'all'
const COLLECTIONS = [
    { title: 'Star Wars', query: 'Star Wars' },
    { title: 'Harry Potter', query: 'Harry Potter' },
    { title: 'Il Signore degli Anelli', query: 'Lord of the Rings' },
]

class MovieCatalog extends Component {
    state = {
       
        reviewDraft: {
            comment: '',
            rate: '',
            elementId: ''
        },
        reviewSubmitError: '',
        reviews: [],
        isReviewModalOpen: false,
        pendingRequests: new Map(),
        selectedCollectionQuery: ALL_COLLECTIONS,
        collectionsWithMovies: [],
    }

    catalogRequest = null

    updatePendingRequests = (requestKey, change) => {
        this.setState(prev => {
            const pendingRequests = new Map(prev.pendingRequests)
            const count = (pendingRequests.get(requestKey) ?? 0) + change

            if (count === 0) {
                pendingRequests.delete(requestKey)
            } else {
                pendingRequests.set(requestKey, count)
            }

            return { pendingRequests }
        })
    }

    handleReviewFieldChange = (event) => {
        const { name, value } = event.target
        this.setState(prev => ({
            reviewDraft: {
                ...prev.reviewDraft,
                [name]: value
            }
        }))
    }

    handleReviewSubmit = async (event) => {
        event.preventDefault()
        const { reviewDraft, pendingRequests } = this.state
        const { comment, rate, elementId } = reviewDraft
        const rating = Number(rate)

        if (!elementId || pendingRequests.has(elementId)) return
        if (!comment.trim() || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            this.setState({ reviewSubmitError: 'Inserisci un commento e un voto da 1 a 5.' })
            return
        }

        this.updatePendingRequests(elementId, 1)
        this.setState({ reviewSubmitError: '' })
        try {
            const response = await fetch(COMMENTS_URL, {
                method: 'POST',
                headers: { ...authHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ comment: comment.trim(), rate: rating, elementId })
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            if (this.state.reviewDraft.elementId === elementId) {
                this.setState({ reviewDraft: { comment: '', rate: '', elementId } })
                await this.fetchMovieReviews(elementId)
            }
        } catch (err) {
            console.error(err)
            this.setState(prev => prev.reviewDraft.elementId === elementId
                ? { reviewSubmitError: 'Impossibile salvare la recensione. Riprova.' }
                : null)
        } finally {
            this.updatePendingRequests(elementId, -1)
        }
    }

    fetchMovieReviews = async (imdbId) => {
        this.updatePendingRequests(imdbId, 1)
        try {
            const response = await fetch(`${COMMENTS_URL}${encodeURIComponent(imdbId)}`, {
                headers: authHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            const reviews = await response.json()
            if (!Array.isArray(reviews)) {
                throw new Error('Risposta inattesa dall’API delle recensioni')
            }

            this.setState(prev => prev.reviewDraft.elementId === imdbId
                ? { reviews }
                : null)
        } catch (err) {
            console.error(err)
        } finally {
            this.updatePendingRequests(imdbId, -1)
        }
    }
    setIsReviewModalOpen = (isOpen) => {
        this.setState({ isReviewModalOpen: isOpen })

    }

    openReviewModal = (imdbId) => {
        this.setState({
            reviewDraft: { comment: '', rate: '', elementId: imdbId },
            reviewSubmitError: '',
            reviews: []
        })
        this.fetchMovieReviews(imdbId)
        this.setIsReviewModalOpen(true)
    }



  
  

    deleteReview = async ({ _id: reviewId, elementId }) => {
        const imdbId = elementId || this.state.reviewDraft.elementId
        if (!reviewId || !imdbId || this.state.pendingRequests.has(imdbId)) return

        this.updatePendingRequests(imdbId, 1)
        try {
            const response = await fetch(`${COMMENTS_URL}${encodeURIComponent(reviewId)}`, {
                method: 'DELETE',
                headers: authHeaders()
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            if (this.state.reviewDraft.elementId === imdbId) {
                await this.fetchMovieReviews(imdbId)
            }
        } catch (error) {
            console.error(error)
        } finally {
            this.updatePendingRequests(imdbId, -1)
        }
    }

    handleCollectionChange = (event) => {
        this.setState({ selectedCollectionQuery: event.target.value })
    }

    fetchCollection = async (collection, signal) => {
        try {
            const response = await fetch(omdbSearchUrl(collection.query), { signal })
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            const data = await response.json()
            if (data.Response === 'False' && data.Error !== 'Movie not found!') {
                throw new Error(data.Error || 'Risposta non valida da OMDb')
            }
            return { ...collection, movies: Array.isArray(data.Search) ? data.Search : [] }
        } catch (error) {
            if (!signal.aborted) {
                console.error(`Errore nel caricamento di ${collection.title}`, error)
            }
            return { ...collection, movies: [], error: 'Impossibile caricare questa categoria.' }
        }
    }

    fetchCollections = async () => {
        this.catalogRequest?.abort()
        const request = new AbortController()
        this.catalogRequest = request
        this.updatePendingRequests(CATALOG_REQUEST, 1)

        try {
            const collectionsWithMovies = await Promise.all(
                COLLECTIONS.map(collection => this.fetchCollection(collection, request.signal))
            )

            if (!request.signal.aborted) {
                this.setState({ collectionsWithMovies })
            }
        } finally {
            this.updatePendingRequests(CATALOG_REQUEST, -1)
        }
    }

    componentDidMount() {
        this.fetchCollections()
    }

    componentWillUnmount() {
        this.catalogRequest?.abort()
    }

    render() {
        
        const { titleQuery } = this.props
        const {
            reviews, pendingRequests, isReviewModalOpen, reviewDraft, reviewSubmitError,
            selectedCollectionQuery, collectionsWithMovies,
        } = this.state
        const isCatalogLoading = pendingRequests.has(CATALOG_REQUEST)
        const isReviewLoading = pendingRequests.has(reviewDraft.elementId)
        const visibleCollections = collectionsWithMovies.filter(({ query }) => (
            selectedCollectionQuery === ALL_COLLECTIONS || query === selectedCollectionQuery
        ))
        const normalizedTitleQuery = titleQuery.toLowerCase()
        const matchesTitle = (movie) => (
            movie.Title.toLowerCase().includes(normalizedTitleQuery)
        )

       
        return <main id="catalogo" className="flex-grow-1 px-3 py-3">
            <div className="d-flex align-items-center flex-wrap gap-3 mb-4">
                <h1 className="h3 mb-0">Catalogo</h1>
                <div className="d-flex align-items-center gap-2">
                    <FormSelect id="catalog-category" size="sm" className="w-auto"
                        value={selectedCollectionQuery} onChange={this.handleCollectionChange}>
                        <option value={ALL_COLLECTIONS}>Tutte le categorie</option>
                        {COLLECTIONS.map(({ title, query }) => <option key={query} value={query}>{title}</option>)}
                    </FormSelect>
                </div>
            </div>
            <ModalReview
                onReviewDelete={this.deleteReview}
                reviews={reviews}
                isLoading={isReviewLoading}
                isReviewModalOpen={isReviewModalOpen}
                onClose={() => this.setIsReviewModalOpen(false)}
                reviewDraft={reviewDraft}
                onReviewSubmit={this.handleReviewSubmit}
                reviewSubmitError={reviewSubmitError}
                onReviewFieldChange={this.handleReviewFieldChange}
            />
            {isCatalogLoading && <Spinner animation="border" size="sm" role="status" className="mb-3">
                <span className="visually-hidden">Caricamento film</span>
            </Spinner>}
            <div className="d-flex flex-column gap-4">
                {visibleCollections.map(({ title, query, movies, error }) => (
                    <MovieCategory key={query} categoryName={title} movies={movies.filter(matchesTitle)}
                        onMovieSelect={this.openReviewModal} isLoading={isCatalogLoading} error={error} />
                ))}
            </div>
        </main>
    }
}
export default MovieCatalog

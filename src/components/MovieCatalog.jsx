import { Container } from "react-bootstrap"
import { Component } from "react"
import { COMMENTS_URL, authHeaders, omdbSearchUrl } from "../config"
import ModalReview from "./ModalReview"
import MovieSearchField from "./MovieSearchField"
import MovieCategory from "./MovieCategory"
class MovieCatalog extends Component {
    state = {
       
        titleQuery: '',
        reviewDraft: {
            comment: '',
            rate: '',
            elementId: ''
        },
        reviewSubmitError: '',
        reviews: [],
        isReviewModalOpen: false,
        isLoading: false,
        starWarsMovies: []
    }
   

    handleSearchChange = (event) => {
        this.setState({ titleQuery: event.target.value })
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
        const { reviewDraft, isLoading } = this.state
        const { comment, rate, elementId } = reviewDraft
        const rating = Number(rate)

        if (isLoading || !elementId) return
        if (!comment.trim() || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            this.setState({ reviewSubmitError: 'Inserisci un commento e un voto da 1 a 5.' })
            return
        }

        try {
            this.setState({ isLoading: true, reviewSubmitError: '' })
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
            this.setState(prev => prev.reviewDraft.elementId === elementId
                ? { isLoading: false }
                : null)
        }
    }

    fetchMovieReviews = async (imdbId) => {
        try {
            this.setState({ isLoading: true })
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
            console.log(err)
        }
        finally {

            this.setState(prev => prev.reviewDraft.elementId === imdbId
                ? { isLoading: false }
                : null)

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



  
  

    deleteReview = async ({ _id: reviewId, elementId: imdbId }) => {
        if (!reviewId) return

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
        }
    }

    fetchStarWarsMovies = async () => {
        try {
            const response = await fetch(omdbSearchUrl('Star Wars'))
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            const data = await response.json()
            this.setState({ starWarsMovies: Array.isArray(data.Search) ? data.Search : [] })
        } catch (error) {
            console.error(error)
        }
    }

       componentDidMount() {
        this.fetchStarWarsMovies()

    }

    render() {
        
        const { reviews, isLoading, isReviewModalOpen, reviewDraft, reviewSubmitError, starWarsMovies, titleQuery } = this.state;
        const filteredMovies = starWarsMovies.filter((movie) =>
            movie.Title.toLowerCase().includes(titleQuery.toLowerCase())
        )

       
        return <Container>
            <ModalReview
                onReviewDelete={this.deleteReview}
                reviews={reviews}
                isLoading={isLoading}
                isReviewModalOpen={isReviewModalOpen}
                onClose={() => this.setIsReviewModalOpen(false)}
                reviewDraft={reviewDraft}
                onReviewSubmit={this.handleReviewSubmit}
                reviewSubmitError={reviewSubmitError}
                onReviewFieldChange={this.handleReviewFieldChange}
            />
            <MovieSearchField titleQuery={titleQuery} onSearchChange={this.handleSearchChange} />

            <MovieCategory categoryName='Star Wars' onMovieSelect={this.openReviewModal} reviews={reviews} movies={filteredMovies} />
        </Container>
    }
}
export default MovieCatalog

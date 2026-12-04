import { Col, Container, Row, Spinner } from
    "react-bootstrap"
import { Component } from "react"
import RowFiltri from "./RowFiltri"
import { COMMENTS_URL, authHeaders, omdbapiUrl } from "../config"
import ModalReview from "./Modal"
import RowFilm from "./RowFilm"
class RowGriglia extends Component {
    state = {
       
        form: {
            ricerca: '',
            prezzoMassimo: ''
        },
        newReviewForm: {
            comment: '',
            rate: '',
            elementId: ''
        },
        newReviewError: '',
        review: [],
        showModal: false,
        isLoading: false,
        film:{
            starWars:[]
        }
    }
   

    takeInputValue = (e) => {
        const { name, value } = e.target
        this.setState((prevState) => ({
            form: {
                ...prevState.form,
                [name]: value
            }
        }
        ))
    }
    takeReviewInputValue = (e) => {
        const { name, value } = e.target
        this.setState(prev => ({
            newReviewForm: {
                ...prev.newReviewForm,
                [name]: value
            }
        }))
    }

    newReview = async (e) => {
        e.preventDefault()
        const { newReviewForm, isLoading } = this.state
        const { comment, rate, elementId } = newReviewForm
        const voto = Number(rate)

        if (isLoading || !elementId) return
        if (!comment.trim() || !Number.isInteger(voto) || voto < 1 || voto > 5) {
            this.setState({ newReviewError: 'Inserisci un commento e un voto da 1 a 5.' })
            return
        }

        try {
            this.setState({ isLoading: true, newReviewError: '' })
            const response = await fetch(COMMENTS_URL, {
                method: 'POST',
                headers: { ...authHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ comment: comment.trim(), rate: voto, elementId })
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            if (this.state.newReviewForm.elementId === elementId) {
                this.setState({ newReviewForm: { comment: '', rate: '', elementId } })
                await this.takePost(elementId)
            }
        } catch (err) {
            console.error(err)
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { newReviewError: 'Impossibile salvare la recensione. Riprova.' }
                : null)
        } finally {
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { isLoading: false }
                : null)
        }
    }

    takePost = async (bookid) => {
        try {
            this.setState(prev => ({ ...prev, isLoading: true }))
            const response = await fetch(`${omdbapiUrl}${bookid}`, {
                headers: authHeaders(),
            });

            if (!response.ok) {
                throw new Error()
            }

            const posts = await response.json()

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { review: posts }
                : null)
        } catch (err) {
            console.log(err)
        }
        finally {

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { isLoading: false }
                : null)

        }
    }
    IsModalOpen = (choice) => {
        this.setState(prev => ({ ...prev, showModal: choice }))

    }

    openReviewModal = (bookid) => {
        this.setState({
            newReviewForm: { comment: '', rate: '', elementId: bookid },
            newReviewError: '',
            review: []
        })
        this.takePost(bookid)
        this.IsModalOpen(true)
    }



  
  

  deleteReview = async (obj) => {
    try {
        const response = await fetch(`${omdbapiUrl}${obj.imdbID}`, {
            method: 'DELETE',
            headers: authHeaders()
        })

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }

        await this.takePost(obj.imdbID)
    } catch (error) {
        console.error(error)
    }
}

     fetchFilm = async ()=>{
        try{
            console.log(omdbapiUrl)
            const response = await fetch(`${omdbapiUrl}s=${encodeURIComponent('star Wars')} `)
            const data = await response.json()
            this.setState(prev=> ({
                ...prev, film:{starWars:data.Search} 
              
            }))
            console.log(this.state.film)
        }catch(err){
            console.error(err)
        }
     }

       componentDidMount() {
        this.fetchFilm()
        this.state.review = []

    }

    render() {
        
        const { review, isLoading, showModal, newReviewForm, newReviewError, film } = this.state;
        const { takeInputValue, takeReviewInputValue, newReview, deleteReview } = this;
        let datiFiltrati = [...this.state.film.starWars]
        datiFiltrati = datiFiltrati.filter((d) =>
            d.Title.toLowerCase().includes(this.state.form.ricerca.toLowerCase()) 
        )

       
        return <Container>
            <ModalReview
                deleteReview={deleteReview}
                review={review}
                isLoading={isLoading}
                showModal={showModal}
                IsModalOpen={this.IsModalOpen}
                newReviewForm={newReviewForm}
                newReview={newReview}
                newReviewError={newReviewError}
                takeReviewInputValue={takeReviewInputValue}
            />
            <RowFiltri takeInputValue={takeInputValue} obj={this.state} />

           <RowFilm categoryName='Star Wars' selectBook={this.openReviewModal}  showModal={showModal} isLoading={isLoading} review={review} categoryFilm={datiFiltrati}></RowFilm>
        </Container>
    }
}
export default RowGriglia

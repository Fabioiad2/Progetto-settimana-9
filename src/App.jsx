import { Component } from 'react'
import './App.css'
import Footer from './components/Footer'
import NavigationBar from './components/NavigationBar'
import MovieCatalog from './components/MovieCatalog'

class App extends Component {
  state = {
    titleQuery: '',
  }

  handleSearchChange = (titleQuery) => {
    this.setState({ titleQuery })
  }

  render() {
    const { titleQuery } = this.state

    return (
      <>
        <NavigationBar titleQuery={titleQuery} onSearchChange={this.handleSearchChange} />
        <MovieCatalog titleQuery={titleQuery} />
        <Footer />
      </>
    )
  }
}

export default App

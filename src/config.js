export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const  TOKEN = import.meta.env.VITE_API_TOKEN;
export const  omdbapiToken = import.meta.env.VITE_OMDBAPI;

export const authHeaders = ()=>({
    Authorization:  `Bearer ${TOKEN}`
})

export const omdbSearchUrl = (title) => {
    const url = new URL('https://www.omdbapi.com/')
    url.searchParams.set('apikey', omdbapiToken)
    url.searchParams.set('s', title)
    return url
}

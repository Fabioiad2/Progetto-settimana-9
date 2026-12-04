export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const  TOKEN = import.meta.env.VITE_API_TOKEN;
export const  omdbapiToken = import.meta.env.VITE_OMDBAPI;

export const authHeaders = ()=>({
    Authorization:  `Bearer ${TOKEN}`
})

export const omdbapiUrl = `https://www.omdbapi.com/?apikey=${omdbapiToken}&`

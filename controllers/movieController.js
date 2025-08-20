require('dotenv').config();
const axios = require('axios');
const OMDB_API_KEY = process.env.OMDB_API_KEY;

const searchMovies = async (req,res) => {
    const title = (req.query.title).trim();
    if(title === ''){
        res.status(400).json({error: "Title query parameter is required" })
    } else{
    try{
        const response = await axios.get(`http://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${title}`)
        res.json(response.data)
    } catch(error){
       if(error.response){
        res.status(error.response.status).json({message:'Error fetching data from external API.' })
       } else{
        res.status(500).json({message: 'A network error occurred.'})
       }
    }
}}

const getMovieDetails = async (req,res) => {
    const id = req.params.id;
    try{
        const response = await axios.get(`http://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${id}`)
        res.json({
            Title: response.data.Title,
            Year: response.data.Year,
            Genre: response.data.Genre,
            Director: response.data.Director,
            Actors: response.data.Actors,
            Description: response.data.Plot,
            imdbRating: response.data.imdbRating,
            BoxOffice: response.data.BoxOffice,
        })
    }catch(error){
       if(error.response){
        res.status(error.response.status).json({message:'Error fetching data from external API.' })
       } else{
        res.status(500).json({message: 'A network error occurred.'})
       }
    }
}

module.exports = {
    getMovieDetails,
    searchMovies,
}

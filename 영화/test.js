function movie() {
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxYzkyYzk4YzAyZjRhMTU5NjZkNzg4YzNjMTAxNmUwOCIsIm5iZiI6MTc5NTQ4MDM5MS43MzEsInN1YiI6IjZiMDRkYjQ3ZGYyY2UzMjYzMTBkZDBlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.8lpRLhmaS5H_ivrGFRGrI-ONcavvS2wmPzSBtq1CxIw'
  }
};

fetch('https://api.themoviedb.org/3/movie/now_playing?language=ko-KR&page=1', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));
}
movie();

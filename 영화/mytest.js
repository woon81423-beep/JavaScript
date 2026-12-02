let APIkey = "1c92c98c02f4a15966d788c3c1016e08";

async function movie(lists) {
  //onclick 하면 들어오는 값
  let res = await fetch(
    //인터넷에서 배열값 요청하기
    `https://api.themoviedb.org/3/movie/${lists}?api_key=${APIkey}&language=ko-KR`,
  );
  let data = await res.json(); //res값을 읽을 수 있게 제이슨으로 바꿔서 data에 넣기
  movielist = data.results; //data안의 results만 가져오기
  render(movielist); //렌더 함수에 results값 넣기
}
//카드형식으로 받은 값을 화면에 나타내기
function render(movielist) {
  movielist.forEach((movie) => {
    //movielist에서 뽑은 값을 하나하나 뽑아내기
    card = `<div class="card">
        <div class="imgBox">
        <img src="https://image.tmdb.org/t/p/w500/${movie.poster_paht}"/>
        <p class = "overview">${movie.overview}</p>
        <p class = "avg"><span>평점</span>${Math.round(movie.vote_average)}</p></div>
        <h2 class="title">${movie.title}</h2></div>`;

    movieBoard.innerHTML += card; //무비보드를 html에 넣기 + 여러개 나타내기
  });
}
//
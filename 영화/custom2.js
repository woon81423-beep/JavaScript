let movieList;
let movieBoard = document.querySelector("#movieBoard");

// let list ="now_playing";
let APIkey = "1c92c98c02f4a15966d788c3c1016e08";
//서버에서 영화 가져오기
async function movie(lists) {
  console.log(lists);
  let response = await fetch(
    `https://api.themoviedb.org/3/movie/${lists}?api_key=${APIkey}&language=ko-KR`,
  );
  let data = await response.json();
  // console.log(lists, data);
  movieList = data.results;
  // console.log(movieList);
  render(movieList);
}

//화면에 나타내는 함수
function render(movieList) {
  // console.log(movieList);
  ((movieBoard.innerHTML = ""),
    movieList.forEach((movie) => {
      // console.log(movie.title) 타이틀
      // console.log(movie.overview) 오버뷰
      // console.log(Math.round(movie.vote_average)) 평점
      //소수점 반올림(Math.round)
      // console.log(movie.poster_path) 포스터 이미지

      card = `<div class="card">
      <div class="imgBox">
        <img src="https://image.tmdb.org/t/p/w500/${movie.poster_path}" />
        <p class="overview">${over(movie.overview)}</p>
        <p class="avg">
          <span>평점</span>${Math.round(movie.vote_average)}
        </p>
      </div>
      <h2 class="title">${movie.title}</h2>
    </div>`;

      movieBoard.innerHTML += card;

      // movieBoard.innerHTML = movieBoard.innerHTML + card;
      // movieBoard()
    }));
}
//오버뷰 100자 이상이면 ...으로 나타내기
function over(text) {
  // console.log(text.length);
  return text.length > 100 ? text.slice(0, 100) + "..." : text;
}

movie("now_playing");

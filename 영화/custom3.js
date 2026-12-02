let movieList;
let movieBoard = document.querySelector("#movieBoard");
let APIkey = "1c92c98c02f4a15966d788c3c1016e08";
let serchInput = document.querySelector("#serchInput");
let serchBtn = document.querySelector("#serchBtn");

//영화버튼클릭
async function movie(lists) {
  // console.log(lists)
  let response = await fetch(
    `https://api.themoviedb.org/3/movie/${lists}?api_key=${APIkey}&language=ko-kr`,
  );
  let data = await response.json();
  // console.log(data);
  movieList = data.results;
  render(movieList);
}
// console.log(serchInput)
// console.log(serchBtn)

//검색버튼클릭
serchBtn.addEventListener("click", async () => {
  // console.log("클릭");
  let keyword = serchInput.value;
  // console.log(keyword);
  let response = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${keyword}&api_key=${APIkey}&language=ko-kr`,
  );

  let data = await response.json();
  console.log(data);
  // console.log(data.results)
  movieList = data.results;
  render(movieList);
  // console.log(movieList)
});

//화면에 보여주기
function render(movieList) {
  // console.log(movieList);
  ((movieBoard.innerHTML = ""),
    movieList.forEach((movie) => {
      cards = `<div class="cards">
      <div class="imgBox">
        <img src="https://image.tmdb.org/t/p/w500/${movie.poster_path}" />
        <p class="overview">${over(movie.overview)}</p>
        <p class="avg">
          <span>평점</span>${Math.round(movie.vote_average)}
        </p>
      </div>
      <h2 class="title">${movie.title}</h2>
    </div>`;

      movieBoard.innerHTML += cards;
    }));
  //오버뷰 100자 이상이면 ...으로 나타내기
  function over(text) {
    // console.log(text.length);
    return text.length > 100 ? text.slice(0, 100) + "..." : text;
  }
}
movie("now_playing");

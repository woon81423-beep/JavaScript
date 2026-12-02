let movieList;
let movieBoard = document.querySelector("#movieBoard");
let APIkey = "1c92c98c02f4a15966d788c3c1016e08";
let serchInput = document.querySelector("#serchInput");
let serchBtn = document.querySelector("#serchBtn");
let swiperWrapper = document.querySelector("#con01 .swiper-wrapper");
let con03Wrapper = document.querySelector("#con03 .swiper-wrapper");
let slideBox = document.querySelector(".slide");

//줄거리 100자 제한
function over(text) {
  if (!text) return "줄거리 정보가 없습니다.";

  return text.length > 100 ? text.slice(0, 100) + "..." : text;
}

//영화 버튼 클릭
async function movie(lists) {
  try {
    let response = await fetch(
      `https://api.themoviedb.org/3/movie/${lists}?api_key=${APIkey}&language=ko-KR`,
    );

    if (!response.ok) throw new Error("영화 데이터를 가져오지 못했습니다.");

    let data = await response.json();
    movieList = data.results;

    render(movieList.slice(0, 10));
  } catch (error) {
    console.log(error);
  }
}

//검색 버튼 클릭
serchBtn.addEventListener("click", async () => {
  let keyword = serchInput.value.trim();

  if (!keyword) return;

  try {
    let response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(keyword)}&api_key=${APIkey}&language=ko-KR`,
    );

    if (!response.ok) throw new Error("검색 데이터를 가져오지 못했습니다.");

    let data = await response.json();

    console.log(data);
    movieList = data.results;

    render(movieList);
  } catch (error) {
    console.log(error);
  }
});

//화면에 보여주기
function render(movieList) {
  movieBoard.innerHTML = "";

  movieList.forEach((movie) => {
    let cards = `
      <div class="cards">
        <div class="imgBox">
          <img src="https://image.tmdb.org/t/p/w500${movie.poster_path || ""}" />
          <p class="overview">${over(movie.overview)}</p>
          <p class="avg">
            <span>평점</span>${Math.round(movie.vote_average)}
          </p>
        </div>
        <h2 class="title">${movie.title}</h2>
      </div>
    `;

    movieBoard.innerHTML += cards;
  });
}

//인기 영화 데이터 가져오기
async function popular() {
  try {
    let response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${APIkey}&language=ko-KR`,
    );

    if (!response.ok)
      throw new Error("인기 영화 데이터를 가져오지 못했습니다.");

    let data = await response.json();

    render2(data.results);
    initSwiper();
  } catch (error) {
    console.log(error);
  }
}

//스와이퍼 연동하기 (인기 영화)
function render2(movieList) {
  swiperWrapper.innerHTML = "";

  movieList.forEach((movie) => {
    let cards = `
      <div class="swiper-slide">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path || ""}" />
        <p class="overview">${over(movie.overview)}</p>
        <p class="avg">
          <span>평점</span>${Math.round(movie.vote_average)}
        </p>
      </div>
    `;

    swiperWrapper.innerHTML += cards;
  });
}

//상영 영화 데이터 가져오기 con02
async function now_playing() {
  let response = await fetch(
    `https://api.themoviedb.org/3/movie/now_playing?api_key=${APIkey}&language=ko-kr`,
  );

  let data = await response.json();

  render3(data.results.slice(0, 4));
  slide();
}

//상영 영화 화면에 출력하기 con02
function render3(movieList) {
  slideBox.innerHTML = "";

  movieList.forEach((movie, index) => {
    let cards = `
      <li>
        <div class="movie">
          <div class="poster">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path || ""}" />

            <p class="overview">${over(movie.overview)}</p>
            <p class="avg">평점 ${Math.round(movie.vote_average)}</p>
          </div>

          <div class="movieInfo">
            <span>0${index + 1}</span>
            <h2><${movie.title}></h2>
          </div>
        </div>
      </li>
    `;

    slideBox.innerHTML += cards;
  });
}
//추천영화 데이터 con03 가져오기
async function top_rated() {
  let response = await fetch(
    `https://api.themoviedb.org/3/movie/top_rated?api_key=${APIkey}&language=ko-kr`,
  );

  let data = await response.json();

  render4(data.results);
}
// con03 추천영화 출력
function render4(movieList) {
  con03Wrapper.innerHTML = "";

  movieList.forEach((movie) => {
    let cards = `
      <div class="swiper-slide">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path || ""}" />
       
        <h2>${movie.title}</h2>
      </div>
    `;

    con03Wrapper.innerHTML += cards;
  });

  con03Swiper.update();
}

//con03 스와이퍼
let con03Swiper = new Swiper(".con03Swiper", {
  slidesPerView: 3,
  grid: {
    rows: 2,
  },
  spaceBetween: 30,
  pagination: {
    el: ".con03-pagination",
    clickable: true,
  },
});

//Swiper 초기화
function initSwiper() {
  var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    loop: true,
    centeredSlides: true,
    slidesPerView: "auto",

    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },

    pagination: {
      el: ".swiper-pagination",
    },

    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    speed: 1000,
  });
}

//GSAP 티켓 효과
let t1 = gsap.timeline();

t1.from(
  ".tiket01",
  {
    scale: 2,
    rotation: 30,
    x: 200,
    duration: 1,
  },
  0,
).from(
  ".tiket02",
  {
    scale: 1.5,
    rotation: -30,
    x: 100,
    y: 200,
    duration: 1,
  },
  0.3,
);

//con02 GSAP
function slide() {
  gsap.to(".left", {
    scrollTrigger: {
      trigger: ".intro",
      start: "top top",
      end: "bottom bottom",
      pin: ".left",
      // markers: true,
    },
  });
}

//최초 실행
popular();
now_playing();
top_rated();
movie("upcoming");

//메뉴 이동
let menuBtn = document.querySelectorAll(".menuBtn");

menuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let target = document.querySelector(btn.dataset.target);

    target.scrollIntoView()
  });
});

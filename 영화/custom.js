let list ="now_playing";
let APIkey = "1c92c98c02f4a15966d788c3c1016e08";


async function movie() {
  let response = await fetch(
    `https://api.themoviedb.org/3/movie/${list}?api_key=${APIkey}&language=ko-KR`,
    
  );
  let data = await response.json();
  console.log(data);
}
movie();

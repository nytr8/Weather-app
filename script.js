function uiAnimations() {
  lottie.loadAnimation({
    container: document.getElementById("anim"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "Wind farm.json",
  });
  lottie.loadAnimation({
    container: document.getElementById("uv"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "uv index.json",
  });
  lottie.loadAnimation({
    container: document.getElementById("sunrise"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "Dark Mode.json",
  });
}
uiAnimations();

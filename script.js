const progressBar = document.getElementById('progress-bar');
const badge = document.getElementById('badge');

window.addEventListener('scroll', updateProgress);

function updateProgress() {
   
  const scrollTop = window.scrollY;

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  const progress = Math.round((scrollTop / docHeight) * 100);

  progressBar.style.width = progress + "%";
  badge.textContent = progress + "% read"

  if(progress >= 100){
    badge.classList.add("complete");
    badge.textContent = " ✔️ complete";
  } else {
    badge.classList.remove("complete");
  }
}
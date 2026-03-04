

const createElements = (arr)=>{
const htmlElements = arr.map(el=>`<span class="btn">${el}</span>`)
 return htmlElements.join(" ")
}
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  const spinner = document.getElementById("spinner");
  const wordContainer = document.getElementById("word-container");
  if (!spinner || !wordContainer) return;

  spinner.classList.toggle("hidden", !status);
  wordContainer.classList.toggle("hidden", status);
};



const loadLessons = () =>{
  manageSpinner(true)
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) =>res.json())
    .then((data) => displayLesson(data.data))
    manageSpinner(false);
  
} ;

const removeActive = ()=>{
    const lessonButtons = document.querySelectorAll(".lesson-btn")
    lessonButtons.forEach((btn)=>btn.classList.remove("active"))
    
};
const loadLevelWord=(id)=>{
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
   fetch(url)
   .then(res=>res.json())
   .then(data=>{
    removeActive()
    const clickBtn = document.getElementById(`lesson-btn-${id}`)
    clickBtn.classList.add("active")
    displayLevelWord(data.data);
    manageSpinner(false);
  
   });
    
}
const loadWordDetail = async (id) => {
  try {
    if (!id) throw new Error("ID পাওয়া যায়নি");

    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

    const details = await res.json();

    
    const word = Array.isArray(details.data) ? details.data[0] : details.data;
    if (!word) throw new Error("Word details পাওয়া যায়নি");

    displayWordDetails(word);
  } catch (err) {
    console.error("loadWordDetail error:", err.message);
  }
};




const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container")
  detailsBox.innerHTML = ` <div class="p-10  space-y-6">
        <h2 class="text-3xl font-bold">${word.word} ( <span><i class="fa-solid fa-microphone-lines"></i></span> :${word.pronunciation})</h2>
        <div>
          <p class="text-2xl">Meaning</p>
          <p class="text-2xl font-bangla">${word.meaning}</p>
        </div>
        <div>
          <p class="text-2xl font-bold">Example</p>
          <p class=" text-2xl">${word.sentence}</p>
        </div>
        
        <div class="text-2xl gap-2">
        <h3 class="text-2xl font-bold mb-2"> সমার্থক শব্দ গুলো</h3>
           <div>${createElements(word.synonyms)}</div>
        </div> 
      </div>`
  document.getElementById("my_modal_5").showModal()
};


const displayLevelWord = (words) => {
const wordContainer = document.getElementById("word-container")
wordContainer.innerHTML = "";
if(words.length == 0){
   wordContainer.innerHTML = `
   <div class="text-center col-span-full text-gray-500 space-y-5 py-10">
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="text-4xl">নেক্সট Lesson এ যান</h2>
    </div>
   `; 
   manageSpinner(false)
}

words.forEach((word) => {
   const card = document.createElement("div")
   card.innerHTML =
   `<div class="bg-white rounded-xl text-center py-10 px-5 shadow-sm space-y-4">
        <h2 class="font-bold text-2xl">${word.word ?word.word:"শব্দ পাওয়া যায়নি "}</h2>
        <p class="font-semibold">Meaning /Pronunciation</p>
        <div class="font-bangla text-2xl font-semibold">"${word.meaning?word.meaning:"meaning খুঁজে পাওয়া যায়নি" } / ${word.pronunciation?word.pronunciation:"pronunciation খুঁজে পাওয়া যায়নি"}"</div>
       
        <div class="flex justify-between ">
            <button onclick="loadWordDetail(${word.id})" class="btn rounded-full"><i class="fa-solid fa-circle-info"></i></button>
            <button onclick = "pronounceWord('${word.word}')" class="btn rounded-full"><i class="fa-solid fa-volume-high"></i></button>
        </div>
    </div>
   `;
    wordContainer.appendChild(card);
});
manageSpinner(false)
}

const displayLesson = (lessons)=>{
const levelContainer = document.getElementById("level-container")
levelContainer.innerHTML = "";
for(let lesson of lessons){
    const btnDiv = document.createElement('div')
    btnDiv.innerHTML = `
    <button id= "lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="lesson-btn btn btn-outline btn-primary rounded-full "><i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
    `
    levelContainer.append(btnDiv)
}

}
loadLessons()
 
document.getElementById("Search-btn").addEventListener("click",()=> {
  removeActive()
 const input = document.getElementById("search-input");
const searchValue = input?.value?.trim().toLowerCase() || "";
console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then(res=>res.json())
  .then(data=> {
  const allWords = data.data;
  console.log(allWords);
  const filterWords = allWords.filter((word)=>word.word.toLowerCase().includes(searchValue))
    displayLevelWord(filterWords)
  
  })
  
  
})
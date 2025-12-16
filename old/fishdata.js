const fishimg =[
    { url: 'img/fishonside.jpg', annotation: 'Fish on side', description:'This fish is cool. I will ramble on and on and so that there is as much text as possible in this particular area of interest. hi there'},
    { url: 'img/fishmirror.jpg', annotation: 'Fish Mirror', description:'This fish is cool too'},
    { url: 'img/fishpickles.jpg', annotation: 'Fish Pickles', description:'This fish is cool 3'},
    { url: 'img/fishcooking.jpg', annotation: 'Fish is cooking', description:'This fish is cool4'},
    { url: 'img/fishreading.jpg', annotation: 'Fish is reading', description:'This fish is cool5'},
    { url: 'img/fishsleeping.jpg', annotation: 'Sleep like a fish', description:'This fish is cool6'},
    { url: 'img/fishbathroom.jpg', annotation: 'Bathroom with a fish', description:'This fish is cool7'},
    { url: 'img/fishlara.jpg', annotation: 'Lara and a fish', description:'This fish is cool8'},
    { url: 'img/fishanna.jpg', annotation: 'Anna with a fish', description:'This fish is cool9'},
    { url: 'img/ronjafish.jpg', annotation: 'Ronja and a fish', description:'This fish is cool12'}, 
]

let displayedImages = fishimg;

function displayImg() {
  const imageList = document.getElementById("fishContent");
  imageList.replaceChildren();

  displayedImages.forEach(({ url, annotation, description}) => {
    const a = document.createElement("a");

    const image = new Image();
    image.src = url;
    image.title = annotation;
    image.innerText=description;

    image.setAttribute("class", "image");

    const label = document.createElement("div");
    label.className = "label";
    label.innerHTML = annotation;

    label.setAttribute("type", "div");

    const imageContainer = document.createElement("div");
    imageContainer.appendChild(label);
    imageContainer.appendChild(a);
    a.appendChild(image);

    imageContainer.className = "imageContainer";
    imageList.append(imageContainer);

    //create Modal to view the image
    const modalViewer = document.createElement("div");
    modalViewer.setAttribute("class", "modalViewer");
    
    const modalBody = document.createElement("div");
    modalBody.setAttribute("class", "modalBody");

    const modalImage = new Image();
    modalImage.src = url;
    modalImage.title = annotation;
    modalImage.setAttribute("class", "modalImage");
    
    const modalInfoText = document.createElement("div");
    modalInfoText.setAttribute("class", "modalInfoText")
    modalInfoText.innerHTML = annotation;

    const modalDescription=document.createElement("div");
    modalDescription.setAttribute("class", "modalDescription");
    modalDescription.innerHTML=description;


    modalViewer.appendChild(modalBody);
    modalBody.appendChild(modalInfoText);
    modalBody.appendChild(modalImage);
    modalBody.appendChild(modalDescription);
    imageList.append(modalViewer);

    a.onclick = function(){
      modalViewer.style.display = "flex";
    }

    window.addEventListener("click", 
      function(event){
        if(event.target == modalViewer){
          modalViewer.style.display = "none";
        }
      }
    )

  });
}


function search() {
    var input;
    var filter;
    var contentElements;

    input = document.getElementById("searchBar");
    filter = input.value.toUpperCase();

    contentElements = document.getElementsByClassName("label");
    
    var i;
    var textValue;

    for(i = 0; i < contentElements.length; i++){
        textValue = contentElements[i].innerHTML;

        if(textValue.toUpperCase().indexOf(filter) > -1 || filter.length < 3){
            contentElements[i].parentElement.style.display = "";
        }
        else{
            contentElements[i].parentElement.style.display = "none";
        }
    }
}

//function wird augfgerufen wenn gerendert wurde
window.addEventListener('DOMContentLoaded', () => {
  displayImg();
});

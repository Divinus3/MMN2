//display content elements
function displayContent(content) {
    const imageList = document.getElementById("fishContent");

    for (const mediaElement in content) {
        if (mediaElement === 'offset' || mediaElement === 'count') {
            break;
        }

        const url = content[mediaElement].url;
        const annotation = content[mediaElement].description;
        const id = content[mediaElement].content_id;

        const a = document.createElement("a");

        const image = new Image();
        image.src = url;
        image.title = annotation;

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
        const modalViewer = createModal(url, annotation, id)
        imageList.append(modalViewer);

        a.onclick = function () {
            modalViewer.style.display = "flex";
        }

        window.addEventListener("click",
            function (event) {
                if (event.target === modalViewer) {
                    modalViewer.style.display = "none";
                }
            }
        )
    }
}

//create modal for each content element
function createModal(url, annotation, contentId) {
    let modalViewer = document.createElement("div");
    modalViewer.setAttribute("class", "modalViewer");
    modalViewer.setAttribute("id", "modal" + contentId)

    const modalBody = document.createElement("div");
    modalBody.setAttribute("class", "modalBody");

    const modalImage = new Image();
    modalImage.src = url;
    modalImage.title = annotation;
    modalImage.setAttribute("class", "modalImage");

    const modalInfoText = document.createElement("div");
    modalInfoText.setAttribute("class", "modalInfoText")
    modalInfoText.innerHTML = annotation;

    const modalComment = document.createElement("div");
    modalComment.setAttribute("id","modalComments"+contentId)
    modalComment.setAttribute("class", "modalComments");
    fetchComments(contentId).then(value => {modalComment.appendChild(value)})

    const modalNewComment = document.createElement("input")
    modalNewComment.setAttribute("id", "input"+contentId)
    modalNewComment.setAttribute("class", "input modalNewComment")

    const arrow = document.createElement("i")
    arrow.setAttribute("class", "arrow")

    const sendCommentButton = document.createElement("button")
    sendCommentButton.setAttribute("class", "sendCommentButton")
    sendCommentButton.appendChild(arrow)
    sendCommentButton.onclick = async() => { await uploadComment(modalNewComment, contentId)}

    if(isLoggedIn){
        modalNewComment.style.display = "inline-block"
        sendCommentButton.style.display = "inline-block"
    }

    const modalCommentBody = document.createElement("div");
    modalCommentBody.setAttribute("class", "modalCommentBody");
    modalCommentBody.appendChild(document.createElement("hr"))
    modalCommentBody.appendChild(modalComment)
    modalCommentBody.appendChild(modalNewComment)
    modalCommentBody.appendChild(sendCommentButton)


    const modalSideInfo = document.createElement("div");
    modalSideInfo.setAttribute("class", "modalSideInfo");
    modalSideInfo.appendChild(modalInfoText);
    modalSideInfo.appendChild(modalCommentBody);

    modalViewer.appendChild(modalBody);
    modalBody.appendChild(modalImage);
    modalBody.appendChild(modalSideInfo);

    return modalViewer
}

function showModal(modalId){
    let modal = document.getElementById(modalId);
    modal.style.display="flex";

    window.addEventListener("click",
        function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        }
    )
}

function hideModal(modalId){
    let modal = document.getElementById("modal"+modalId);{
        modal.style.display = "none";
    }
}

//display message, when all content was loaded
function displayEndOfContent() {
    document.getElementById("endInfo").style.display = "block";
}
//fetch new content
async function loadNewContent(){
    let response;

    try {
        response = await fetch(location.protocol + '//' + location.host + '/content/' + offset, {method: 'GET'})
    } catch(e) {
        console.error(e);
    }

    const mediaData = await response.json();

    offset += mediaData.count;

    if (mediaData.count <= 0) {
        displayEndOfContent();
    } else {
        displayContent(mediaData);
    }
}
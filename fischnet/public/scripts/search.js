//filter Content by only displaying content that matches the search
function search() {
    let input;
    let filter;
    let contentElements;

    input = document.getElementById("searchBar");
    filter = input.value.toUpperCase();

    contentElements = document.getElementsByClassName("label");

    let i;
    let textValue;

    for (i = 0; i < contentElements.length; i++) {
        textValue = contentElements[i].innerHTML;

        if (textValue.toUpperCase().indexOf(filter) > -1 || filter.length < 3) {
            contentElements[i].parentElement.style.display = "";
        } else {
            contentElements[i].parentElement.style.display = "none";
        }
    }
}
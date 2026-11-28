let defaultBackground, defaultText;

window.onload = function() {
  const imageDiv = document.getElementById("image");
  defaultBackground = imageDiv.style.backgroundImage;
  defaultText = imageDiv.textContent;
};



  const imageDiv = document.getElementById("image");
  if (!imageDiv) {
    console.error("Div with id 'image' not found");
    return;
  }

  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
  imageDiv.textContent = previewPic.alt;


}

function showCaption(container) {
  const caption = container.querySelector('.caption');
  caption.style.opacity = '1';
}

function hideCaption(container) {
  const caption = container.querySelector('.caption');
  caption.style.opacity = '0';
}

function undoUpdate() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = defaultBackground;
  imageDiv.textContent = defaultText;
}

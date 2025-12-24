
const fileInput = document.querySelector(".file-input"),
  filterOptions = document.querySelectorAll(".filter button"),
  filterName = document.querySelector(".filter-info .name"),
  filterValue = document.querySelector(".filter-info .value"),
  filterSlider = document.querySelector(".slider input"),
  rotateOptions = document.querySelectorAll(".rotate button"),
  previewImg = document.querySelector(".preview-img img"),
  resetFilterBtn = document.querySelector(".reset-filter"),
  chooseImgBtn = document.querySelector(".choose-img"),
  saveImgBtn = document.querySelector(".save-img"),
  cropBtn = document.querySelector(".crop-img"),
  autoEnhanceBtn = document.querySelector(".auto-enhance"),
  textInput = document.querySelector(".text-input"),
  textColor = document.querySelector(".text-color"),
  textSize = document.querySelector(".text-size");


let brightness = 100,
  saturation = 100,
  inversion = 0,
  grayscale = 0;

let rotate = 0,
  flipHorizontal = 1,
  flipVertical = 1;


const loadImage = () => {
  const file = fileInput.files[0];
  if (!file) return;

  previewImg.src = URL.createObjectURL(file);
  previewImg.onload = () => {
    resetFilter();
    document.querySelector(".container").classList.remove("disable");
  };
};


const applyFilter = () => {
  previewImg.style.transform = `rotate(${rotate}deg) scale(${flipHorizontal}, ${flipVertical})`;
  previewImg.style.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;
};


autoEnhanceBtn.addEventListener("click", () => {
  brightness = 120;
  saturation = 120;
  inversion = 0;
  grayscale = 0;

  filterSlider.value = brightness;
  filterValue.innerText = `${brightness}%`;

  applyFilter();
});


filterOptions.forEach(option => {
  option.addEventListener("click", () => {
    document.querySelector(".filter .active").classList.remove("active");
    option.classList.add("active");
    filterName.innerText = option.innerText;

    if (option.id === "brightness") {
      filterSlider.max = 200;
      filterSlider.value = brightness;
    } else if (option.id === "saturation") {
      filterSlider.max = 200;
      filterSlider.value = saturation;
    } else if (option.id === "inversion") {
      filterSlider.max = 100;
      filterSlider.value = inversion;
    } else {
      filterSlider.max = 100;
      filterSlider.value = grayscale;
    }
    filterValue.innerText = `${filterSlider.value}%`;
  });
});


const updateFilter = () => {
  filterValue.innerText = `${filterSlider.value}%`;
  const active = document.querySelector(".filter .active").id;

  if (active === "brightness") brightness = filterSlider.value;
  else if (active === "saturation") saturation = filterSlider.value;
  else if (active === "inversion") inversion = filterSlider.value;
  else grayscale = filterSlider.value;

  applyFilter();
};


rotateOptions.forEach(option => {
  option.addEventListener("click", () => {
    if (option.id === "left") rotate -= 90;
    else if (option.id === "right") rotate += 90;
    else if (option.id === "horizontal") flipHorizontal *= -1;
    else flipVertical *= -1;

    applyFilter();
  });
});


const resetFilter = () => {
  brightness = 100;
  saturation = 100;
  inversion = 0;
  grayscale = 0;
  rotate = 0;
  flipHorizontal = 1;
  flipVertical = 1;

  filterOptions[0].click();
  applyFilter();
};


cropBtn.addEventListener("click", () => {
  if (!previewImg.src) return alert("Select an image first");

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const w = previewImg.naturalWidth * 0.7;
  const h = previewImg.naturalHeight * 0.7;

  canvas.width = w;
  canvas.height = h;

  ctx.drawImage(
    previewImg,
    (previewImg.naturalWidth - w) / 2,
    (previewImg.naturalHeight - h) / 2,
    w,
    h,
    0,
    0,
    w,
    h
  );

  previewImg.src = canvas.toDataURL("image/png");
});


const saveImage = () => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = previewImg.naturalWidth;
  canvas.height = previewImg.naturalHeight;

  ctx.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.scale(flipHorizontal, flipVertical);

  ctx.drawImage(
    previewImg,
    -canvas.width / 2,
    -canvas.height / 2,
    canvas.width,
    canvas.height
  );


  if (textInput.value) {
    ctx.fillStyle = textColor.value;
    ctx.font = `${textSize.value}px Poppins`;
    ctx.fillText(textInput.value, -canvas.width / 2 + 40, -canvas.height / 2 + 60);
  }

  const link = document.createElement("a");
  link.download = "image.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};


filterSlider.addEventListener("input", updateFilter);
resetFilterBtn.addEventListener("click", resetFilter);
saveImgBtn.addEventListener("click", saveImage);
fileInput.addEventListener("change", loadImage);
chooseImgBtn.addEventListener("click", () => fileInput.click());

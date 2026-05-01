let selectedImage = null;

// preview images
document.getElementById("fileInput").addEventListener("change", function(e){
    let files = e.target.files;
    let preview = document.getElementById("preview");

    preview.innerHTML = "";

    Array.from(files).forEach((file, index)=>{
        let reader = new FileReader();

        reader.onload = function(event){
            let div = document.createElement("div");
            div.className = "imgBox";

            let img = document.createElement("img");
            img.src = event.target.result;

            div.appendChild(img);
            preview.appendChild(div);

            div.onclick = ()=>{
                document.querySelectorAll(".imgBox").forEach(el=>el.classList.remove("active"));
                div.classList.add("active");
                selectedImage = file;
            };

            if(index === 0){
                div.classList.add("active");
                selectedImage = file;
            }
        };

        reader.readAsDataURL(file);
    });
});

// OCR function
function startOCR(){

    if(!selectedImage){
        alert("Please select an image!");
        return;
    }

    let status = document.getElementById("status");
    let progress = document.getElementById("progress");

    status.innerText = "Processing started...";
    progress.style.width = "0%";

    Tesseract.recognize(
        selectedImage,
        'eng+ben',
        {
            logger: m=>{
                if(m.status === "recognizing text"){
                    let p = Math.floor(m.progress * 100);
                    progress.style.width = p + "%";
                    status.innerText = "Processing... " + p + "%";
                }else{
                    status.innerText = m.status;
                }
            }
        }
    ).then(({ data: { text } })=>{
        document.getElementById("output").value = text;
        status.innerText = "Completed ✅";
        progress.style.width = "100%";
    });

}

// copy text
function copyText(){
    let text = document.getElementById("output");
    text.select();
    document.execCommand("copy");
    alert("Copied!");
}

// download txt
function downloadText(){
    let text = document.getElementById("output").value;

    if(!text){
        alert("No text to download!");
        return;
    }

    let blob = new Blob([text], { type: "text/plain" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "extracted-text.txt";
    link.click();
}


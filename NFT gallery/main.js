// NFT DATA ARRAY

const nftData = [

{
    title: "Cyber Punk",
    imageURL: "https://picsum.photos/id/237/400/400",
    description: "A futuristic cyberpunk NFT with neon city vibes.",
    price: "2 ETH"
},


{
    title: "Digital Monkey",
    imageURL: "https://picsum.photos/id/1025/400/400",
    description: "A rare digital monkey artwork from the virtual jungle.",
    price: "1.5 ETH"
},


{
    title: "Space Explorer",
    imageURL: "https://picsum.photos/id/1011/400/400",
    description: "An astronaut exploring unknown digital worlds.",
    price: "3 ETH"
},


{
    title: "Golden Skull",
    imageURL: "https://picsum.photos/id/1005/400/400",
    description: "A golden skull collectible NFT.",
    price: "5 ETH"
},


{
    title: "Pixel Art",
    imageURL: "https://picsum.photos/id/96/400/400",
    description: "A classic pixel-style digital collectible.",
    price: "0.8 ETH"
}

];





const grid = document.getElementById("nftGrid");

const modal = document.getElementById("modal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalPrice = document.getElementById("modalPrice");

const closeBtn = document.getElementById("closeBtn");

const buyBtn = document.getElementById("buyBtn");





// Render NFT Cards

function displayNFTs(){


    nftData.forEach((nft)=>{


        const card = document.createElement("div");

        card.classList.add("nft-card");


        card.innerHTML = `

            <img src="${nft.imageURL}">

            <h3>${nft.title}</h3>

            <p class="price">
                ${nft.price}
            </p>

        `;



        card.addEventListener("click", ()=>{

            openModal(nft);

        });



        grid.appendChild(card);

    });


}





// Open Modal

function openModal(nft){


    modal.style.display = "flex";


    modalImage.src = nft.imageURL;

    modalTitle.textContent = nft.title;

    modalDescription.textContent = nft.description;

    modalPrice.textContent = nft.price;


    buyBtn.textContent = "Buy";


}





// Close Modal

closeBtn.onclick = ()=>{

    modal.style.display = "none";

};




// Close if user clicks outside

window.onclick = (event)=>{

    if(event.target === modal){

        modal.style.display = "none";

    }

};





// Buy button

buyBtn.onclick = ()=>{

    buyBtn.textContent = "Purchased";

};





// Start App

displayNFTs();


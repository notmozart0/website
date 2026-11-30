const heading = document.querySelector("h1");

if (heading.innerText === "Discover Aswan") {

    const reasons = document.querySelector("main section ul");

    const reasonsButton = document.createElement("button");

    reasonsButton.innerText = "Show Reasons";

    reasons.style.display = "none";

    reasons.parentElement.insertBefore(reasonsButton, reasons);

    reasonsButton.addEventListener("click", function() {

        if (reasons.style.display === "none") {
            reasons.style.display = "block";
            reasonsButton.innerText = "Hide Reasons";
        } else {
            reasons.style.display = "none";
            reasonsButton.innerText = "Show Reasons";
        }

    });

    const sections = document.querySelectorAll("main section");

    for (let i = 1; i < sections.length; i++) {

        const paragraph = sections[i].querySelector("p");

        const detailsButton = document.createElement("button");

        detailsButton.innerText = "Show Details";

        paragraph.style.display = "none";

        sections[i].insertBefore(detailsButton, paragraph);

        detailsButton.addEventListener("click", function() {

            if (paragraph.style.display === "none") {
                paragraph.style.display = "block";
                detailsButton.innerText = "Hide Details";
            } else {
                paragraph.style.display = "none";
                detailsButton.innerText = "Show Details";
            }

        });

    }

}

if (heading.innerText === "Places to Visit in Aswan") {

    const images = document.querySelectorAll("main img");

    for (let i = 0; i < images.length; i++) {

        images[i].style.width = "200px";
        images[i].style.height = "auto";
        images[i].title = "Click here to zoom";
        images[i].style.cursor = "pointer";

        images[i].addEventListener("click", function() {

            if (images[i].style.width === "100%") {

                images[i].style.width = "200px";

            } else {

                for (let j = 0; j < images.length; j++) {
                    images[j].style.width = "200px";
                    images[j].style.maxWidth = "100%";
                }

                images[i].style.width = "100%";
                images[i].style.maxWidth = "600px";

            }

        });

    }


    const rows = document.querySelectorAll("tbody tr");

    for (let i = 0; i < rows.length; i++) {

        rows[i].addEventListener("mouseover", function() {
            rows[i].style.backgroundColor = "#f0e6d2";
        });

        rows[i].addEventListener("mouseout", function() {
            rows[i].style.backgroundColor = "";
        });

    }

}



if (heading.innerText === "Aswan Visitor Guide") {

   

    const form = document.querySelector("main form");

    const submitButton = document.querySelector('input[type="submit"]');

    submitButton.type = "button";


   
    const feedbackList = document.createElement("div");

    const feedbackHeading = document.createElement("h3");

    feedbackHeading.innerText = "Submitted Feedback";

    feedbackList.appendChild(feedbackHeading);

    form.parentElement.appendChild(feedbackList);

    submitButton.addEventListener("click", function() {

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const attraction = document.querySelector("#attraction").value;
        const comments = document.querySelector("#comments").value;


        if (name === "" || email === "" || comments === "") {

            alert("Please fill in all the fields.");

        } else {

            let attractionName;

            if (attraction === "philae") {
                attractionName = "Philae Temple";
            } else if (attraction === "abu-simbel") {
                attractionName = "Abu Simbel Temples";
            } else if (attraction === "nasser") {
                attractionName = "Lake Nasser";
            } else {
                attractionName = "Other";
            }


            const feedback = document.createElement("p");

            feedback.innerText = name + " likes " + attractionName + ". " + comments;

            feedbackList.appendChild(feedback);

            alert("Thank you for your feedback, " + name + "!");
            document.querySelector("#name").value = "";
            document.querySelector("#email").value = "";
            document.querySelector("#comments").value = "";

        }

    });

}
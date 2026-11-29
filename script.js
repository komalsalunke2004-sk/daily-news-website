const container = document.getElementById("news-container");
const searchInput = document.getElementById("searchInput");

const apiKey = "YOUR_API_KEY";

let allNews = [];

function getNews(category) {
    document.querySelectorAll("#categories button").forEach(button => {
    button.classList.remove("active");
});

const activeButton = [...document.querySelectorAll("#categories button")]
    .find(button => button.getAttribute("onclick").includes(`'${category}'`));

if (activeButton) {
    activeButton.classList.add("active");
}
    container.innerHTML = "<p>Loading news...</p>";

    let query = "news";

    if (category !== "all") {
        query = category;
    }

    fetch(`https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.status !== "ok") {
                container.innerHTML = "<p>News is temporarily unavailable.</p>";
                return;
            }

            allNews = data.articles;
            displayNews(allNews);
        })
        .catch(error => {
            container.innerHTML = "<h3>News is temporarily unavailable.</h3>";
            console.log(error);
        });
}

function displayNews(newsList) {
    container.innerHTML = "";

    if (newsList.length === 0) {
        container.innerHTML = "<h3>No news found!</h3>";
        return;
    }

    newsList.forEach(news => {
        container.innerHTML += `
            <div class="news-card">
                ${news.urlToImage
                    ? `<img src="${news.urlToImage}" alt="News Image">`
                    : `<div class="no-image">No Image Available</div>`}
                <h3>${news.title || "No title"}</h3>
                <p>${news.description || "No description available"}</p>
                <a href="${news.url}" target="_blank">Read More</a>
            </div>
        `;
    });
}

searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();

    const filteredNews = allNews.filter(news =>
        (news.title || "").toLowerCase().includes(searchText) ||
        (news.description || "").toLowerCase().includes(searchText)
    );

    displayNews(filteredNews);
});

getNews("all");

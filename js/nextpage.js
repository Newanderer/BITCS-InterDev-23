
function redirectToNewPage(nextpage) {
    // 在上一页中跳转到下一页时传递上一页的 URL
    var nextPageURL = nextpage + "?referrer=" + encodeURIComponent(window.location.href);
    window.location.href = nextPageURL;
}

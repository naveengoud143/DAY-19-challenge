let pages = ["home", "about", "products", "home", "cart", "checkout"];
let k = 3;
function hasUniqueWindow(pages, k) {
    let start = 0;
    let set = new Set();

    for (let end = 0; end < pages.length; end++) {
        while (set.has(pages[end])) {
            set.delete(pages[start]);
            start++;
        }
        set.add(pages[end]);
        if (end - start + 1 === k) {
            return true;
        }
    }
    return false;
}
console.log(hasUniqueWindow(pages, k));

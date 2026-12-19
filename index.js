let top_opened = false;
let left_opened = false;
let right_opened = false;

function check_bottom_drawer_visibility() {
    if (top_opened && left_opened && right_opened) {
        document.querySelector("#bottom-drawer").style.visibility = "visible";
    }
}

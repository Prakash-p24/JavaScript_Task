const check_btn = document.getElementById("check-all");
const uncheck_btn = document.getElementById("uncheck-all");
const toggle_btn = document.getElementById("uncheck-selected");
const check_one = document.getElementById("checkbox-one");
const check_two = document.getElementById("checkbox-two");
const check_three = document.getElementById("checkbox-three");
const check_four = document.getElementById("checkbox-four");
const check_five = document.getElementById("checkbox-five");
check_btn.addEventListener("click", function() {
    document.querySelectorAll(".checkall").forEach(cb => cb.checked = true);
});
uncheck_btn.addEventListener("click", function() {
    document.querySelectorAll(".checkall").forEach(cb => cb.checked = false);
});
toggle_btn.addEventListener("click", function() {
    document.querySelectorAll(".checkall").forEach(cb => cb.checked = !cb.checked);
});
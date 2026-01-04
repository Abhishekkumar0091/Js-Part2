function applyTheme(theme)
{
    document.body.classList.remove("dark","light");
    document.body.classList.add(theme);
}
function getsystemTheme()
{
    return window.matchMedia("(prefers-color-scheme:dark)").matches
    ?"dark"
    :"light";
}
function setInitialTheme()
{
    const saveTheme = localStorage.getItem("theme");
    applyTheme(saveTheme || getsystemTheme());
}
// set initial theme
setInitialTheme();
// listen to systemtheme change anly if no theme is stored
window
.matchMedia("(prefers-color-scheme:dark)")
.addEventListener("change", () =>
    {
        if(!localStorage.getItem("theme"))
        {
            applyTheme(getsystemTheme());
        }
    });
    // theme toggle button
    document.querySelector("button").addEventListener("click", () => {
        const currentTheme=document.body.classList.contains("dark")
        ?"dark"
        :"light";

        const newTheme = currentTheme === "dark"? "light":"dark";
        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    });
     


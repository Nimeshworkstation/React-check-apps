function customRender(reactElement, maincontainer) {
  const domElement = document.createElement(reactElement.type);
  domElement.innerHTML = reactElement.Children;

  for (const prop in reactElement.props) {
    if (prop == "Children") continue;
    domElement.setAttribute(`${prop}`, reactElement.props[prop]);
  }
  maincontainer.appendChild(domElement);
}
const reactElement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_blank",
  },
  Children: "Click me to visit google",
};
const maincontainer = document.getElementById("#root");
customRender(reactElement, maincontainer);

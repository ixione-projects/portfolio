import { Panic } from "./definitions";

function Component(clazz: Function, context: ClassDecoratorContext) {
    console.log(clazz, context);
}

@Component
class MainRoot extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        if (!this.shadowRoot) {
            Panic("`shadowRoot` must be defined");
        }

        this.shadowRoot!.innerHTML = `
        <style>
        p {
          color: green;
        }
      </style>
        <p>Hello ${this.getAttribute('name') || 'World'}!</p>
    `;
    }
}

customElements.define('main-root', MainRoot);

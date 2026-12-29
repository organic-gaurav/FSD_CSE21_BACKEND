/**
 * Experiment 1.2: Simulate DOM-like event handling in Node.js using the events module.
 */
const EventEmitter = require("events");

class DOMEvent {
  constructor(type, target, detail = {}) {
    this.type = type;
    this.target = target;
    this.currentTarget = target;
    this.detail = detail;
    this.timeStamp = Date.now();
    this.defaultPrevented = false;
    this.propagationStopped = false;
  }

  preventDefault() {
    this.defaultPrevented = true;
  }

  stopPropagation() {
    this.propagationStopped = true;
  }
}

class DOMElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.parent = null;
  }

  appendChild(child) {
    child.parent = this;
    return child;
  }

  addEventListener(eventType, handler) {
    this.on(eventType, handler);
  }

  removeEventListener(eventType, handler) {
    this.off(eventType, handler);
  }

  dispatchEvent(eventType, detail = {}) {
    const event =
      eventType instanceof DOMEvent
        ? eventType
        : new DOMEvent(eventType, this, detail);

    let node = this;
    while (node && !event.propagationStopped) {
      event.currentTarget = node;
      node.emit(event.type, event);
      node = node.parent;
    }

    return !event.defaultPrevented;
  }
}

class ButtonElement extends DOMElement {
  constructor(id, label) {
    super("button", id);
    this.label = label;
  }

  click() {
    return this.dispatchEvent("click", { label: this.label });
  }

  mouseover() {
    return this.dispatchEvent("mouseover", { label: this.label });
  }
}

console.log("--- Experiment 1.2: DOM-like Event Handling in Node.js ---");

const container = new DOMElement("div", "card-container");
const submitButton = new ButtonElement("submit-btn", "Submit Form");
container.appendChild(submitButton);

const onContainerClick = (event) => {
  console.log(
    `[Bubbled to #${event.currentTarget.id}] "${event.type}" originated from #${event.target.id}`
  );
};

const onButtonHover = (event) => {
  console.log(
    `[#${event.target.id}] Mouse hovered over "${event.detail.label}"`
  );
};

container.addEventListener("click", onContainerClick);

submitButton.addEventListener("click", (event) => {
  console.log(
    `[#${event.target.id}] Button "${event.detail.label}" clicked! Preventing default submit.`
  );
  event.preventDefault();
});

submitButton.addEventListener("mouseover", onButtonHover);

// Trigger mouseover and click (click bubbles up to container)
submitButton.mouseover();
const defaultAllowed = submitButton.click();
console.log(`Default action allowed after click? ${defaultAllowed}`);

// Demonstrate removeEventListener and stopPropagation
submitButton.removeEventListener("mouseover", onButtonHover);
submitButton.mouseover(); // No output because listener was removed

const cancelButton = new ButtonElement("cancel-btn", "Cancel");
container.appendChild(cancelButton);
cancelButton.addEventListener("click", (event) => {
  console.log(`[#${event.target.id}] Cancel clicked (stopping propagation).`);
  event.stopPropagation();
});
cancelButton.click(); // Will NOT bubble to #card-container

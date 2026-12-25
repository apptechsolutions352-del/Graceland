/* ==========================================================================
   Graceland School — Enquiry forms
   Client-side validation + optional POST to a real form endpoint.
   IMPORTANT: No success message is shown unless a delivery service accepts
   the message. When GRACELAND_SITE.formEndpoint is empty, valid submissions
   show an honest "not connected" error and keep the visitor's text.
   ========================================================================== */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+0-9()\-.\s]{7,20}$/;

  function clean(value) { return String(value == null ? "" : value).trim(); }

  function errorFor(field) {
    var name = field.getAttribute("name");
    var value = clean(field.value);
    var type = field.getAttribute("data-validate") || name;

    if (field.hasAttribute("required") && !value) {
      if (name === "category") return "Choose an enquiry category.";
      if (name === "message") return "Enter a short message.";
      return "Please complete this field.";
    }
    if (!value) return ""; /* optional field */

    if (type === "name" || name === "name") {
      if (value.length < 2) return "Enter the parent or guardian’s full name.";
      if (value.length > 90) return "Please keep the name under 90 characters.";
    }
    if (type === "phone" || name === "phone") {
      var digits = value.replace(/\D/g, "");
      if (!PHONE_RE.test(value) || digits.length < 7 || digits.length > 15) {
        return "Enter a phone number with 7 to 15 digits, for example +260 97 000 0000.";
      }
    }
    if (type === "email" || name === "email") {
      if (!EMAIL_RE.test(value) || value.length > 160) return "Enter a valid email address, such as name@example.com.";
    }
    if (type === "message" || name === "message") {
      if (value.length < 10) return "Please write at least 10 characters so the school can help.";
      if (value.length > 1500) return "Please keep your message under 1,500 characters.";
    }
    return "";
  }

  function setFieldState(form, field, message) {
    var errorEl = form.querySelector('[data-error-for="' + field.name + '"]');
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateField(form, field) {
    var message = errorFor(field);
    setFieldState(form, field, message);
    return !message;
  }

  function setStatus(status, state, html) {
    status.dataset.state = state;
    status.textContent = "";
    if (html) status.innerHTML = html;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function notConnectedMessage() {
    var config = window.GRACELAND_SITE || {};
    var phone = config.phone || {};
    var phoneText = "";
    if (phone.href && phone.display) {
      phoneText = ' You can call the school on <a href="' + escapeHtml(phone.href) + '">' + escapeHtml(phone.display) + "</a> (a public listing, to be confirmed).";
    }
    return "<strong>Your message was not sent.</strong> This form is not connected to a delivery service yet." + phoneText + ' Please use the details on the <a href="contact.html">Contact page</a> until delivery is live.';
  }

  function updateCounter(form) {
    var counter = form.querySelector("[data-char-count]");
    if (!counter) return;
    var field = form.querySelector('[name="' + counter.getAttribute("data-char-count") + '"]');
    if (!field) return;
    counter.textContent = field.value.length + " / " + (field.getAttribute("maxlength") || "1500");
  }

  function initForm(form) {
    var status = form.querySelector("[data-form-status]");
    var submit = form.querySelector('[type="submit"]');
    var connectNote = form.querySelector("[data-form-connect-note]");
    if (!status || !submit) return;

    var endpoint = clean((window.GRACELAND_SITE || {}).formEndpoint);
    if (connectNote) connectNote.hidden = !!endpoint;

    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(function (field) {
      return !field.disabled && field.type !== "hidden" && field.name !== "_gotcha" && field.name !== "website";
    });
    var realFields = fields.filter(function (field) { return !field.closest(".hp-field"); });

    function validateAll() {
      var firstInvalid = null;
      realFields.forEach(function (field) {
        var ok = validateField(form, field);
        if (!ok && !firstInvalid) firstInvalid = field;
      });
      return firstInvalid;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.dataset.submitted = "true";

      /* Honeypot: silently stop bots without showing a success message. */
      var trap = form.querySelector('[name="_gotcha"]');
      if (trap && clean(trap.value)) return;

      var firstInvalid = validateAll();
      if (firstInvalid) {
        setStatus(status, "error", "Please check the highlighted fields and try again. Your message was not sent.");
        firstInvalid.focus();
        return;
      }

      var currentEndpoint = clean((window.GRACELAND_SITE || {}).formEndpoint);
      if (!currentEndpoint) {
        setStatus(status, "error", notConnectedMessage());
        status.focus({ preventScroll: false });
        return;
      }

      var original = submit.innerHTML;
      submit.disabled = true;
      submit.innerHTML = "<span>Sending your enquiry…</span>";
      setStatus(status, "info", "Sending your enquiry to the school…");

      var payload = new FormData(form);
      payload.set("form_type", form.getAttribute("data-form") || "enquiry");
      payload.set("page", window.location.pathname.split("/").pop() || "index.html");

      fetch(currentEndpoint, {
        method: "POST",
        body: payload,
        headers: { "Accept": "application/json" }
      }).then(function (response) {
        if (!response.ok) throw new Error("Form endpoint returned " + response.status);
        form.reset();
        form.dataset.submitted = "false";
        realFields.forEach(function (field) {
          field.removeAttribute("aria-invalid");
          var errorEl = form.querySelector('[data-error-for="' + field.name + '"]');
          if (errorEl) errorEl.textContent = "";
        });
        updateCounter(form);
        setStatus(status, "success", "Thank you. Your enquiry has been sent to Graceland School. The school will reply using the contact details you provided.");
        status.focus({ preventScroll: false });
      }).catch(function () {
        setStatus(status, "error", "<strong>Your message could not be sent.</strong> Please try again, or contact the school using the details on the <a href=\"contact.html\">Contact page</a>. Your message was not sent.");
        status.focus({ preventScroll: false });
      }).finally(function () {
        submit.disabled = false;
        submit.innerHTML = original;
        if (window.GracelandUI) window.GracelandUI.renderIcons(submit);
      });
    });

    realFields.forEach(function (field) {
      var eventName = field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(eventName, function () {
        if (field.name === "message") updateCounter(form);
        if (form.dataset.submitted === "true" || field.dataset.touched === "true") {
          validateField(form, field);
        }
        if (status.dataset.state === "error") setStatus(status, "", "");
      });
      field.addEventListener("blur", function () {
        field.dataset.touched = "true";
        if (clean(field.value)) validateField(form, field);
      });
    });

    updateCounter(form);
  }

  function initForms() {
    var forms = document.querySelectorAll("form[data-form]");
    for (var i = 0; i < forms.length; i++) initForm(forms[i]);
  }

  window.GracelandForms = { errorFor: errorFor };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForms);
  } else {
    initForms();
  }
})();

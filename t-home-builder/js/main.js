/*
  T- Home Builders and Developers — page renderer and interactions
  All property copy comes from js/content.js.
  This file only handles layout, accessibility, the lightbox, navigation,
  the inquiry form and the motion layer.
*/
(function () {
  "use strict";

  var content = window.SITE_CONTENT;
  if (!content) return;

  var q = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  var qa = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };
  var motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var motionOK = !motionQuery || !motionQuery.matches;
  var easeSoft = "cubic-bezier(0.22, 1, 0.36, 1)";

  function animate(node, frames, options) {
    if (!node || !motionOK || typeof node.animate !== "function") return;
    node.animate(frames, options);
  }
  var isPlaceholder = function (value) {
    return typeof value === "string" && /\[[^\]]+\]/.test(value);
  };
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var isConfiguredEmail = function () {
    return (
      typeof content.owner.email === "string" &&
      !isPlaceholder(content.owner.email) &&
      emailPattern.test(content.owner.email)
    );
  };
  var whatsappHref =
    "https://wa.me/" +
    content.owner.whatsapp +
    "?text=" +
    encodeURIComponent(content.owner.whatsappMessage);

  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function setText(selector, value) {
    var node = q(selector);
    if (node && value !== undefined && value !== null) node.textContent = value;
  }

  function setImage(image, photo, loading) {
    if (!image || !photo) return;
    image.src = photo.src;
    if (photo.srcset) image.srcset = photo.srcset;
    else image.removeAttribute("srcset");
    if (photo.sizes) image.sizes = photo.sizes;
    else image.removeAttribute("sizes");
    if (photo.width) image.width = photo.width;
    if (photo.height) image.height = photo.height;
    image.alt = photo.alt || "";
    image.loading = loading || "lazy";
    image.decoding = "async";
  }

  function renderNav(selector) {
    var list = q(selector);
    if (!list) return;
    list.replaceChildren();
    content.ui.nav.forEach(function (item) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      li.appendChild(link);
      list.appendChild(li);
    });
  }

  function renderRows(selector, rows) {
    var body = q(selector);
    if (!body) return;
    body.replaceChildren();
    rows.forEach(function (row) {
      var tr = document.createElement("tr");
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = row.label;
      var td = document.createElement("td");

      if (row.href) {
        var link = document.createElement("a");
        link.href = row.href;
        link.textContent = row.value;
        td.appendChild(link);
      } else {
        td.appendChild(document.createTextNode(row.value));
      }

      if (row.note) {
        var note = create("span", "cell-note", row.note);
        td.appendChild(note);
      }

      tr.appendChild(th);
      tr.appendChild(td);
      body.appendChild(tr);
    });
  }

  /* ---------- Metadata ---------- */
  document.title = content.site.metaTitle;
  document.documentElement.lang = content.site.language;

  function setMeta(attribute, key, value) {
    var meta = q('meta[' + attribute + '="' + key + '"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attribute, key);
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", value);
  }

  setMeta("name", "description", content.site.metaDescription);
  setMeta("property", "og:title", content.site.metaTitle);
  setMeta("property", "og:description", content.site.metaDescription);
  setMeta("property", "og:image:alt", content.site.ogImageAlt);
  setMeta("name", "twitter:title", content.site.metaTitle);
  setMeta("name", "twitter:description", content.site.metaDescription);
  setMeta("name", "twitter:image:alt", content.site.ogImageAlt);

  if (!isPlaceholder(content.site.url)) {
    var baseUrl = content.site.url.replace(/\/?$/, "/");
    var absoluteImage = new URL(content.site.ogImage, baseUrl).href;
    var canonical = q('link[rel="canonical"]');
    if (canonical) canonical.href = baseUrl;
    setMeta("property", "og:url", baseUrl);
    setMeta("property", "og:image", absoluteImage);
    setMeta("name", "twitter:image", absoluteImage);
  }

  /* ---------- Header and navigation ---------- */
  qa("[data-brand-name]").forEach(function (node) {
    node.replaceChildren();
    var lines = content.site.brandLines || [content.site.name];
    lines.forEach(function (line, index) {
      node.appendChild(
        create(
          "span",
          "brand-name-line" + (index > 0 ? " brand-name-tail" : ""),
          line
        )
      );
    });
  });
  qa("[data-brand-location]").forEach(function (node) {
    node.textContent = content.site.location;
  });

  renderNav("[data-nav-list]");
  renderNav("[data-mobile-nav-list]");
  renderNav("[data-footer-links]");

  var menuButton = q("[data-menu-button]");
  var mobileNav = q("#mobile-nav");
  var mobileNavContact = q("[data-mobile-nav-contact]");

  function setMenu(open, returnFocus) {
    if (!menuButton || !mobileNav) return;
    mobileNav.hidden = !open;
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.textContent = open ? content.ui.closeMenu : content.ui.menu;
    if (open) {
      var firstLink = q("a", mobileNav);
      if (firstLink) firstLink.focus();
    } else if (returnFocus) {
      menuButton.focus();
    }
  }

  if (menuButton) menuButton.textContent = content.ui.menu;
  if (menuButton) {
    menuButton.addEventListener("click", function () {
      setMenu(mobileNav.hidden, false);
    });
  }
  if (mobileNav) {
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false, false);
    });
  }
  document.addEventListener("click", function (event) {
    if (!mobileNav || mobileNav.hidden) return;
    if (!event.target.closest(".site-header")) setMenu(false, false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileNav && !mobileNav.hidden) {
      setMenu(false, true);
    }
  });
  var desktopQuery = window.matchMedia("(min-width: 1024px)");
  var closeMenuOnDesktop = function (event) {
    if (event.matches) setMenu(false, false);
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", closeMenuOnDesktop);
  else if (desktopQuery.addListener) desktopQuery.addListener(closeMenuOnDesktop);

  /* ---------- Owner links ---------- */
  qa("[data-owner-name]").forEach(function (node) {
    node.textContent = content.owner.name;
  });
  qa("[data-side-owner]").forEach(function (node) {
    node.textContent = content.owner.name;
  });
  qa("[data-footer-owner]").forEach(function (node) {
    node.textContent = content.owner.name;
  });

  if (mobileNavContact) {
    mobileNavContact.replaceChildren(
      document.createTextNode("Call " + content.owner.name + " on ")
    );
    var navCallLink = create("a", null, content.owner.phoneDisplay);
    navCallLink.href = content.owner.phoneHref;
    navCallLink.setAttribute("data-phone-link", "");
    mobileNavContact.appendChild(navCallLink);
    mobileNavContact.appendChild(document.createTextNode("."));
  }

  qa("[data-phone-link]").forEach(function (link) {
    link.href = content.owner.phoneHref;
    if (!link.classList.contains("mobile-call")) {
      link.textContent = content.owner.phoneDisplay;
    }
  });
  var mobileCall = q(".mobile-call");
  if (mobileCall) {
    mobileCall.setAttribute("aria-label", "Call " + content.owner.name + " on " + content.owner.phoneDisplay);
  }

  setText(".mobile-call", content.ui.call);

  qa("[data-negotiation-link]").forEach(function (link) {
    link.href = content.owner.negotiationHref;
    link.textContent = content.owner.negotiationDisplay;
  });

  qa("[data-whatsapp]").forEach(function (link) {
    link.href = whatsappHref;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  qa(".button-primary[data-whatsapp]").forEach(function (link) {
    link.textContent = content.ui.primaryCta;
  });

  /* ---------- Hero ---------- */
  setText("[data-hero-title]", content.hero.headline);
  setText("[data-hero-support]", content.hero.support);
  setText("[data-hero-price]", content.hero.price);
  setText("[data-hero-book]", content.hero.bookLabel);
  setText("[data-hero-see]", content.hero.seeLabel);
  setText("[data-hero-caption]", content.hero.caption);

  var heroMedia = q("[data-hero-media]");
  if (heroMedia) heroMedia.setAttribute("aria-label", content.hero.alt);

  /* ---------- Gallery ---------- */
  var gallery = q("[data-gallery]");
  if (gallery) {
    gallery.replaceChildren();
    content.photos.items.forEach(function (photo, index) {
      var figure = create(
        "figure",
        "gallery-item" + (photo.placeholder ? "" : " gallery-item--portrait")
      );
      var button = create("button", "gallery-button");
      button.type = "button";
      button.setAttribute("aria-label", "Open photo " + (index + 1) + " of " + content.photos.items.length + ": " + photo.caption);
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "lightbox");

      var image = document.createElement("img");
      image.loading = "lazy";
      image.decoding = "async";
      setImage(image, photo, "lazy");
      button.appendChild(image);
      button.addEventListener("click", function () {
        openLightbox(index, button);
      });

      var caption = create("figcaption", "gallery-caption");
      caption.appendChild(create("span", null, photo.caption));
      caption.appendChild(create("span", "gallery-kind", photo.kind));

      figure.appendChild(button);
      figure.appendChild(caption);
      gallery.appendChild(figure);
    });
  }

  setText("[data-photos-title]", content.photos.title);
  setText("[data-photos-intro]", content.photos.intro);
  setText("[data-gallery-cta-heading]", content.ui.galleryCtaHeading);
  setText("[data-gallery-cta-text]", content.ui.galleryCtaText);

  /* ---------- Details ---------- */
  setText("[data-details-title]", content.details.title);
  setText("[data-details-intro]", content.details.intro);
  setText("[data-details-caption]", content.details.caption);
  setText("[data-side-label]", content.details.sideLabel);
  setText("[data-side-copy]", content.details.sideCopy);
  setText("[data-after-details-text]", content.ui.afterDetailsCtaText);
  renderRows("[data-details-rows]", content.details.rows);

  /* ---------- About ---------- */
  setText("[data-about-title]", content.about.title);
  var aboutParagraphs = q("[data-about-paragraphs]");
  if (aboutParagraphs) {
    aboutParagraphs.replaceChildren();
    content.about.paragraphs.forEach(function (text) {
      aboutParagraphs.appendChild(create("p", null, text));
    });
  }
  var aboutPhoto = q("[data-about-photo]");
  if (aboutPhoto) setImage(aboutPhoto, content.about.photo, "lazy");
  setText("[data-about-caption]", content.about.photo.caption);

  /* ---------- Building and surroundings ---------- */
  setText("[data-building-title]", content.building.title);
  setText("[data-building-intro]", content.building.intro);
  setText("[data-amenities-title]", content.building.amenitiesTitle);
  setText("[data-amenities-note]", content.building.amenitiesNote);
  setText("[data-nearby-title]", content.building.nearbyTitle);
  setText("[data-nearby-intro]", content.building.nearbyIntro);

  var amenitiesList = q("[data-amenities-list]");
  if (amenitiesList) {
    amenitiesList.replaceChildren();
    content.building.amenities.forEach(function (amenity) {
      amenitiesList.appendChild(create("li", null, amenity));
    });
  }

  var nearbyGroups = q("[data-nearby-groups]");
  if (nearbyGroups) {
    nearbyGroups.replaceChildren();
    content.building.nearbyGroups.forEach(function (group) {
      var groupNode = create("div", "nearby-group");
      groupNode.appendChild(create("h4", null, group.label));
      var list = create("ul", "nearby-list");
      group.items.forEach(function (place) {
        var item = document.createElement("li");
        item.appendChild(create("span", null, place.name));
        item.appendChild(create("span", "nearby-distance", place.distance));
        list.appendChild(item);
      });
      groupNode.appendChild(list);
      nearbyGroups.appendChild(groupNode);
    });
  }

  /* ---------- Location ---------- */
  setText("[data-location-title]", content.location.title);
  setText("[data-address-title]", content.location.addressTitle);
  setText("[data-address-note]", content.location.addressNote);
  setText("[data-map-note]", content.location.mapNote);

  var address = q("[data-address]");
  if (address) {
    address.replaceChildren();
    content.location.addressLines.forEach(function (line, index) {
      if (index > 0) address.appendChild(document.createElement("br"));
      address.appendChild(document.createTextNode(line));
    });
  }

  var mapLink = q("[data-map-link]");
  if (mapLink) {
    mapLink.href = content.location.mapLink;
    mapLink.textContent = content.location.mapLinkLabel;
  }

  var mapEmbed = q("[data-map-embed]");
  if (mapEmbed) {
    mapEmbed.src = content.location.mapEmbed;
    mapEmbed.title = content.location.mapTitle;
  }

  /* ---------- Contact and form ---------- */
  setText("[data-contact-title]", content.contact.title);
  setText("[data-contact-intro]", content.contact.intro);
  setText("[data-direct-title]", content.contact.directTitle);
  setText("[data-contact-owner-label]", content.contact.ownerLabel);
  setText("[data-contact-phone-label]", content.contact.phoneLabel);
  setText("[data-contact-whatsapp-label]", content.contact.whatsappLabel);
  setText("[data-contact-negotiation-label]", content.contact.negotiationLabel);
  setText("[data-form-title]", content.contact.formTitle);
  setText("[data-required-note]", content.ui.form.requiredNote);
  setText("[data-form-note]", content.ui.form.privacy);

  function setFieldLabel(id, text, required) {
    var label = q('label[for="' + id + '"]');
    if (!label) return;
    label.textContent = text;
    if (required) {
      label.appendChild(document.createTextNode(" "));
      var mark = create("span", null, "*");
      mark.setAttribute("aria-hidden", "true");
      label.appendChild(mark);
    }
  }

  setFieldLabel("name", content.ui.form.nameLabel, true);
  setFieldLabel("phone", content.ui.form.phoneLabel, true);
  setFieldLabel("email", content.ui.form.emailLabel, false);
  setFieldLabel("visit", content.ui.form.visitLabel, true);
  setFieldLabel("message", content.ui.form.messageLabel, true);
  setFieldLabel("company-website", content.ui.form.honeypotLabel, false);

  var nameField = q("#name");
  var phoneField = q("#phone");
  var emailField = q("#email");
  var visitField = q("#visit");
  var messageField = q("#message");
  var honeypotField = q("#company-website");
  var submitButton = q("#inquiry-form button[type='submit']");
  var form = q("[data-inquiry-form]");
  var formStatus = q("[data-form-status]");
  var formFallback = q("[data-form-fallback]");

  if (nameField) nameField.placeholder = content.ui.form.namePlaceholder;
  if (phoneField) phoneField.placeholder = content.ui.form.phonePlaceholder;
  if (emailField) emailField.placeholder = content.ui.form.emailPlaceholder;
  if (messageField) messageField.placeholder = content.ui.form.messagePlaceholder;
  if (submitButton) submitButton.textContent = content.ui.form.submit;

  if (visitField) {
    var now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    visitField.min = now.toISOString().slice(0, 16);
  }

  var endpointConfigured =
    typeof content.contact.formEndpoint === "string" &&
    !isPlaceholder(content.contact.formEndpoint) &&
    /^https?:\/\//i.test(content.contact.formEndpoint);

  var whatsappForm = !endpointConfigured && !isConfiguredEmail();
  if (submitButton && whatsappForm && content.ui.form.submitWhatsapp) {
    submitButton.textContent = content.ui.form.submitWhatsapp;
  }

  if (form) {
    if (endpointConfigured) {
      form.setAttribute("action", content.contact.formEndpoint);
    } else {
      form.setAttribute("action", "#");
    }

    var subjectField = document.createElement("input");
    subjectField.type = "hidden";
    subjectField.name = "_subject";
    subjectField.value = "Flat inquiry from " + content.site.name + " website";
    form.appendChild(subjectField);

    var sourceField = document.createElement("input");
    sourceField.type = "hidden";
    sourceField.name = "source";
    sourceField.value = content.site.name + " website";
    form.appendChild(sourceField);
  }

  function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle("is-error", type === "error");
    formStatus.classList.toggle("is-success", type === "success");
    if (message) {
      animate(
        formStatus,
        [
          { opacity: 0.4, transform: "translateY(4px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 220, easing: easeSoft }
      );
    }
  }

  function clearFieldError(field) {
    if (!field) return;
    var fieldWrap = field.closest(".field");
    if (!fieldWrap) return;
    var error = q(".field-error", fieldWrap);
    if (error) error.remove();
    field.removeAttribute("aria-invalid");
    field.setAttribute("aria-describedby", "form-status");
  }

  function setFieldError(field, message) {
    if (!field) return;
    var fieldWrap = field.closest(".field");
    if (!fieldWrap) return;
    var error = q(".field-error", fieldWrap);
    if (!error) {
      error = create("p", "field-error");
      error.id = field.id + "-error";
      field.insertAdjacentElement("afterend", error);
    }
    error.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", "form-status " + error.id);
  }

  function clearAllErrors() {
    [nameField, phoneField, emailField, visitField, messageField].forEach(clearFieldError);
  }

  function buildMailto() {
    var subject = "Flat inquiry from " + nameField.value.trim();
    var bodyLines = [
      "Name: " + nameField.value.trim(),
      "Phone: " + phoneField.value.trim(),
      emailField.value.trim() ? "Email: " + emailField.value.trim() : "",
      "Preferred visit: " + visitField.value.replace("T", " "),
      "",
      messageField.value.trim(),
      "",
      "Sent from the " + content.site.name + " website."
    ].filter(Boolean);
    return (
      "mailto:" +
      content.owner.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(bodyLines.join("\n"))
    );
  }

  function buildWhatsappInquiry() {
    var when = new Date(visitField.value);
    var visit = isNaN(when.getTime())
      ? visitField.value
      : when.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    var lines = [
      "Hello " + content.owner.name + ", I would like to ask about the flats at " + content.site.name + ".",
      "",
      "Name: " + nameField.value.trim(),
      "Phone: " + phoneField.value.trim()
    ];
    if (emailField.value.trim()) lines.push("Email: " + emailField.value.trim());
    lines.push("Preferred visit: " + visit, "", messageField.value.trim());
    return "https://wa.me/" + content.owner.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function renderFormFallback(message, whatsappLink) {
    if (!formFallback) return;
    formFallback.hidden = false;
    formFallback.replaceChildren();
    formFallback.appendChild(create("p", null, message));

    var links = document.createElement("p");
    var whatsapp = create("a", null, "Message " + content.owner.name + " on WhatsApp");
    whatsapp.href = whatsappLink || whatsappHref;
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    links.appendChild(whatsapp);
    links.appendChild(document.createTextNode(" · "));

    var phone = create("a", null, "Call " + content.owner.phoneDisplay);
    phone.href = content.owner.phoneHref;
    links.appendChild(phone);

    if (isConfiguredEmail()) {
      links.appendChild(document.createTextNode(" · "));
      var email = create("a", null, "Email " + content.owner.email);
      email.href = "mailto:" + content.owner.email;
      links.appendChild(email);
    }
    formFallback.appendChild(links);
  }

  if (form) {
    [nameField, phoneField, emailField, visitField, messageField].forEach(function (field) {
      if (!field) return;
      field.addEventListener("input", function () {
        clearFieldError(field);
        if (formStatus && formStatus.classList.contains("is-error")) setStatus("", "");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!nameField || !phoneField || !emailField || !visitField || !messageField) return;

      if (honeypotField && honeypotField.value.trim()) return;

      clearAllErrors();
      var firstInvalid = null;
      var phoneDigits = phoneField.value.replace(/\D/g, "");
      var visitDate = new Date(visitField.value);

      if (nameField.value.trim().length < 2) {
        setFieldError(nameField, content.ui.form.errors.name);
        firstInvalid = firstInvalid || nameField;
      }
      if (phoneDigits.length < 10) {
        setFieldError(phoneField, content.ui.form.errors.phone);
        firstInvalid = firstInvalid || phoneField;
      }
      if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
        setFieldError(emailField, content.ui.form.errors.email);
        firstInvalid = firstInvalid || emailField;
      }
      if (!visitField.value || isNaN(visitDate.getTime()) || visitDate.getTime() < Date.now() - 300000) {
        setFieldError(visitField, content.ui.form.errors.visit);
        firstInvalid = firstInvalid || visitField;
      }
      if (messageField.value.trim().length < 10) {
        setFieldError(messageField, content.ui.form.errors.message);
        firstInvalid = firstInvalid || messageField;
      }

      if (firstInvalid) {
        setStatus(content.ui.form.errors.summary, "error");
        firstInvalid.focus();
        return;
      }

      if (formFallback) formFallback.hidden = true;
      var formData = new FormData(form);
      formData.delete("company-website");

      if (endpointConfigured) {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = content.ui.form.sending;
        }
        form.setAttribute("aria-busy", "true");
        setStatus(content.ui.form.sending, "");

        fetch(content.contact.formEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        })
          .then(function (response) {
            if (!response.ok) throw new Error("Form request failed");
            form.reset();
            clearAllErrors();
            setStatus(content.ui.form.success, "success");
            if (formFallback) formFallback.hidden = true;
          })
          .catch(function () {
            setStatus(content.ui.form.error, "error");
            renderFormFallback(content.ui.form.error);
          })
          .finally(function () {
            if (submitButton) {
              submitButton.disabled = false;
              submitButton.textContent = content.ui.form.submit;
            }
            form.removeAttribute("aria-busy");
          });
      } else if (isConfiguredEmail()) {
        window.location.href = buildMailto();
        setStatus(content.ui.form.successFallback, "success");
        renderFormFallback(content.ui.form.successFallback);
      } else {
        var inquiryLink = buildWhatsappInquiry();
        window.open(inquiryLink, "_blank", "noopener");
        setStatus(content.ui.form.whatsappOpening, "success");
        renderFormFallback(content.ui.form.whatsappFallback, inquiryLink);
      }
    });
  }

  /* ---------- Lightbox labels ---------- */
  setText("[data-lightbox-close]", content.ui.lightbox.close);
  setText("[data-lightbox-prev]", content.ui.lightbox.previous);
  setText("[data-lightbox-next]", content.ui.lightbox.next);
  setText("#lightbox-title", content.ui.lightbox.label);

  /* ---------- Footer ---------- */
  setText("[data-footer-contact-title]", content.footer.contactTitle);
  setText("[data-footer-links-title]", content.footer.quickLinksTitle);
  setText("[data-footer-disclaimer-title]", content.footer.disclaimerTitle);
  setText("[data-footer-payment-note]", content.footer.paymentNote);
  setText("[data-footer-disclaimer]", content.site.disclaimer);
  setText("[data-footer-updated]", content.footer.updated);
  setText("[data-footer-copyright]", "© " + new Date().getFullYear() + " " + content.site.name + ".");

  /* ---------- Lightbox ---------- */
  var lightbox = q("#lightbox");
  var lightboxImage = q("[data-lightbox-image]");
  var lightboxCaption = q("[data-lightbox-caption]");
  var lightboxKind = q("[data-lightbox-kind]");
  var lightboxCount = q("[data-lightbox-count]");
  var lightboxClose = q("[data-lightbox-close]");
  var lightboxPrev = q("[data-lightbox-prev]");
  var lightboxNext = q("[data-lightbox-next]");
  var currentPhoto = 0;
  var lastTrigger = null;
  var swipeStartX = 0;
  var swipeStartY = 0;
  var swipeActive = false;

  function updateLightbox(index, animateChange) {
    var items = content.photos.items;
    currentPhoto = (index + items.length) % items.length;
    var photo = items[currentPhoto];

    if (lightboxImage) {
      lightboxImage.src = photo.src;
      if (photo.srcset) {
        lightboxImage.srcset = photo.srcset;
        lightboxImage.sizes = "100vw";
      } else {
        lightboxImage.removeAttribute("srcset");
        lightboxImage.removeAttribute("sizes");
      }
      lightboxImage.width = photo.width || 1200;
      lightboxImage.height = photo.height || 900;
      lightboxImage.alt = photo.alt || "";
    }
    if (lightboxCaption) lightboxCaption.textContent = photo.caption;
    if (lightboxKind) lightboxKind.textContent = photo.kind;
    if (lightboxCount) {
      lightboxCount.textContent = "Photo " + (currentPhoto + 1) + " of " + items.length;
    }

    if (animateChange) {
      animate(
        lightboxImage,
        [{ opacity: 0.35 }, { opacity: 1 }],
        { duration: 220, easing: easeSoft }
      );
    }
  }

  function openLightbox(index, trigger) {
    if (!lightbox) return;
    lastTrigger = trigger || null;
    updateLightbox(index);
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    document.body.classList.add("lightbox-open");
    if (lightboxClose) lightboxClose.focus();
  }

  updateLightbox(0);

  if (lightbox) {
    lightbox.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      if (lastTrigger) lastTrigger.focus();
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        updateLightbox(currentPhoto + 1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        updateLightbox(currentPhoto - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        updateLightbox(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        updateLightbox(content.photos.items.length - 1, true);
      }
    });
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", function () {
      if (lightbox) lightbox.close();
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function () {
      updateLightbox(currentPhoto - 1, true);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function () {
      updateLightbox(currentPhoto + 1, true);
    });
  }

  var lightboxFigure = q(".lightbox-figure");
  if (lightboxFigure) {
    lightboxFigure.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse") return;
      swipeStartX = event.clientX;
      swipeStartY = event.clientY;
      swipeActive = true;
    });
    lightboxFigure.addEventListener("pointerup", function (event) {
      if (!swipeActive) return;
      swipeActive = false;
      var deltaX = event.clientX - swipeStartX;
      var deltaY = event.clientY - swipeStartY;
      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
        updateLightbox(currentPhoto + (deltaX < 0 ? 1 : -1), true);
      }
    });
    lightboxFigure.addEventListener("pointercancel", function () {
      swipeActive = false;
    });
  }

  /* ---------- Motion: hero intro and scroll reveals ---------- */
  function playHeroIntro() {
    if (!motionOK) return;
    qa(".hero-copy > *").forEach(function (node, index) {
      animate(
        node,
        [{ transform: "translateY(8px)" }, { transform: "translateY(0)" }],
        {
          duration: 620,
          delay: 30 + index * 40,
          easing: easeSoft,
          fill: "backwards"
        }
      );
    });
  }

  function setupReveals() {
    if (!motionOK || !("IntersectionObserver" in window)) return;

    var revealSelector = [
      ".section-heading",
      ".gallery-item",
      ".inline-cta",
      ".details-table",
      ".details-side",
      ".about-copy",
      ".about-figure",
      ".building-grid > div",
      ".location-copy",
      ".map-wrap",
      ".contact-copy",
      ".form-panel"
    ].join(",");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    function observe(nodes) {
      nodes.forEach(function (node, index) {
        node.classList.add("reveal");
        node.style.setProperty("--reveal-delay", Math.min(index * 60, 240) + "ms");
        observer.observe(node);
      });
    }

    qa("main > section:not(.hero)").forEach(function (section) {
      observe(qa(revealSelector, section));
    });

    var footer = q(".site-footer");
    if (footer) observe(qa(".footer-top > *", footer));
  }

  function revealAll() {
    qa(".reveal").forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener("change", function (event) {
      motionOK = !event.matches;
      if (event.matches) revealAll();
    });
  } else if (motionQuery && motionQuery.addListener) {
    motionQuery.addListener(function (event) {
      motionOK = !event.matches;
      if (event.matches) revealAll();
    });
  }

  playHeroIntro();
  setupReveals();
})();

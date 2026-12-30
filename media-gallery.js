(() => {
  "use strict";

  const slides = [
    {
      src: "./hero-banner.webp",
      title: "صحتي – منتجات طبيعية لحياة أفضل",
      text: "اكتشف منتجات صحتي المختارة"
    },
    {
      src: "./how-to-order.webp",
      title: "اطلب بسهولة من صحتي",
      text: "اختر منتجاتك وأرسل طلبك عبر واتساب"
    },
    {
      src: "./0.webp",
      title: "منتجات صحتي",
      text: "تعرّف على منتجاتنا"
    },
    {
      src: "./1.webp",
      title: "خيارات متنوعة",
      text: "تسوّق بسهولة من مكانك"
    },
    {
      src: "./2.webp",
      title: "صحتك تهمنا",
      text: "تواصل معنا لمعرفة التفاصيل"
    },
    {
      src: "./3.webp",
      title: "SSEHATI – صحتي",
      text: "الطلب والتوصيل في نواكشوط"
    }
  ];

  const css = document.createElement("style");

  css.textContent = `
    .ssehati-gallery {
      position: relative;
      width: 100%;
      max-width: 1126px;
      margin: 14px auto 0;
      padding: 0 17px;
    }

    .ssehati-gallery-frame {
      position: relative;
      height: clamp(170px, 30vw, 310px);
      overflow: hidden;
      border-radius: 22px;
      background: #eaf5ed;
      box-shadow: 0 10px 28px #153d2518;
    }

    .ssehati-gallery-slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity .65s ease;
      margin: 0;
    }

    .ssehati-gallery-slide.active {
      opacity: 1;
      visibility: visible;
    }

    .ssehati-gallery-slide img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .ssehati-gallery-caption {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      padding: 28px 18px 18px;
      color: #fff;
      background: linear-gradient(0deg, #082d1ee8, transparent);
      text-shadow: 0 1px 3px #0008;
    }

    .ssehati-gallery-caption b {
      display: block;
      font-size: clamp(16px, 3vw, 24px);
    }

    .ssehati-gallery-caption span {
      font-size: 13px;
    }

    .ssehati-gallery-dots {
      position: absolute;
      bottom: 12px;
      left: 14px;
      display: flex;
      gap: 6px;
      z-index: 2;
    }

    .ssehati-gallery-dots button {
      width: 9px;
      height: 9px;
      padding: 0;
      border: 0;
      border-radius: 20px;
      background: #ffffff99;
    }

    .ssehati-gallery-dots button.active {
      width: 24px;
      background: #fff;
    }

    @media (max-width: 600px) {
      .ssehati-gallery {
        padding: 0 12px;
        margin-top: 10px;
      }

      .ssehati-gallery-frame {
        height: 190px;
        border-radius: 16px;
      }

      .ssehati-gallery-caption {
        padding: 25px 12px 14px;
      }

      .ssehati-gallery-caption span {
        font-size: 11px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .ssehati-gallery-slide {
        transition: none;
      }
    }
  `;

  document.head.appendChild(css);

  function init() {
    if (document.querySelector(".ssehati-gallery")) return;

    const header = document.querySelector("body > header");

    if (!header) return;

    const gallery = document.createElement("section");
    gallery.className = "ssehati-gallery";
    gallery.setAttribute(
      "aria-label",
      "معرض صور صحتي المتحرك"
    );

    const frame = document.createElement("div");
    frame.className = "ssehati-gallery-frame";

    const dots = document.createElement("div");
    dots.className = "ssehati-gallery-dots";

    slides.forEach((slide, index) => {
      const figure = document.createElement("figure");

      figure.className =
        "ssehati-gallery-slide" +
        (index === 0 ? " active" : "");

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.title;
      img.loading = index === 0 ? "eager" : "lazy";
      img.decoding = "async";

      img.onerror = () => {
        figure.remove();
        const dot = dots.children[index];
        if (dot) dot.remove();
      };

      const caption = document.createElement("figcaption");
      caption.className = "ssehati-gallery-caption";

      const title = document.createElement("b");
      title.textContent = slide.title;

      const desc = document.createElement("span");
      desc.textContent = slide.text;

      caption.append(title, desc);
      figure.append(img, caption);
      frame.appendChild(figure);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute(
        "aria-label",
        "عرض الصورة " + (index + 1)
      );

      dot.className = index === 0 ? "active" : "";

      dot.addEventListener("click", () => show(index));

      dots.appendChild(dot);
    });

    gallery.append(frame, dots);
    header.insertAdjacentElement("afterend", gallery);

    let current = 0;

    function show(index) {
      const figures = [
        ...frame.querySelectorAll(".ssehati-gallery-slide")
      ];

      const buttons = [
        ...dots.querySelectorAll("button")
      ];

      if (!figures.length) return;

      current =
        ((index % figures.length) + figures.length) %
        figures.length;

      figures.forEach((el, i) => {
        el.classList.toggle("active", i === current);
      });

      buttons.forEach((el, i) => {
        el.classList.toggle("active", i === current);
      });
    }

    let timer = window.setInterval(
      () => show(current + 1),
      4500
    );

    gallery.addEventListener("mouseenter", () => {
      window.clearInterval(timer);
    });

    gallery.addEventListener("mouseleave", () => {
      window.clearInterval(timer);
      timer = window.setInterval(
        () => show(current + 1),
        4500
      );
    });

    document.addEventListener("visibilitychange", () => {
      window.clearInterval(timer);

      if (!document.hidden) {
        timer = window.setInterval(
          () => show(current + 1),
          4500
        );
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();

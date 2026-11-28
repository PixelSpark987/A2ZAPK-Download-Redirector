// ==UserScript==
// @name         A2ZAPK - Download Redirector
// @description  Redirects A2ZAPK item detail pages to their download pages
// @author       PixelSpark987 - https://is.gd/PS987
// @namespace    PixelSpark987 - TamperMonkey Scripts
// @version      2026-11-27
// @match        *://a2zapk.dev/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    "use strict";

    const currentUrl = window.location.href;
    const match = currentUrl.match(/^https:\/\/a2zapk\.dev\/(\d+)-.*$/);

    if (!match) {
        return;
    }

    const appId = match[1];
    const targetUrl = `https://a2zapk.dev/dload/${appId}/`;

    if (currentUrl !== targetUrl) {
        window.location.replace(targetUrl);
    }
})();
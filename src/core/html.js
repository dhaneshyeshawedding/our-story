(function (App) {
'use strict';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHTML = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c]);

class SafeHTML {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

const raw = (v) => new SafeHTML(String(v ?? ''));

function serialize(v) {
  if (v == null || v === false) return '';
  if (Array.isArray(v)) return v.map(serialize).join('');
  if (v instanceof SafeHTML) return v.value;
  return escapeHTML(v);
}

function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => { out += serialize(v) + strings[i + 1]; });
  return new SafeHTML(out);
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

App.html = { escapeHTML, raw, html, $, $$ };
})(window.PardaInvite = window.PardaInvite || {});

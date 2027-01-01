import { flow, points, table } from "./noteBlocks.js";

export const guyton = ["Guyton and Hall Textbook of Medical Physiology, topical contents", "https://www.us.elsevierhealth.com/guyton-and-hall-textbook-of-medical-physiology-9780443111013.html"];
export const openStax = (label, slug) => [label, `https://openstax.org/books/anatomy-and-physiology-2e/pages/${slug}`];
export const group = (name, ...types) => ({ group: name, types });
export const section = (id, title, ...blocks) => ({ id, title, blocks });
export const figure = (file, width, height, alt, labels, caption, extension = "webp") => ({
  image: `/theory-notes/physiology/${file}.${extension}`, width, height, alt, labels, caption, fullSize: true,
});
export { flow, points, table };

"use strict";

module.exports = {
  generateExportEntry(name, scopedName) {
    const key = { first: "tag\\:a", second: "tag:a" }[name] || name;
    return { key, value: scopedName };
  },
};

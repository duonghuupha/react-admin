import React from "react";

export function highlight(text, keyword) {
    if (!keyword || !text) return text;
    const regex = new RegExp(`(${keyword})`, "ig");
    return String(text)
        .split(regex)
        .map((part, index) =>
            part.toLowerCase() === keyword.toLowerCase()
                ? React.createElement("mark", { key: index }, part)
                : part
        );
}
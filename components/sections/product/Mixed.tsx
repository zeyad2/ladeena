import { Fragment } from "react";

export function Mixed({ text }: { text: string }) {
  return text.split(/(\d[\d.,]*\s?SAR)/).map((part, i) =>
    i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : <Fragment key={i}>{part}</Fragment>);
}

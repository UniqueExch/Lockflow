"use client";

export default function ConfirmationError({ error }: { error: Error }) {
  return <p className="text-danger">{error.message}</p>;
}

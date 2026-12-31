"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Aset } from "../Aset";
import { Tombol } from "../Tombol";
import { tombolClass } from "../tombolClass";
import { formatDate } from "@/lib/dates";
import { CAUSE_LABELS, type GraveSummary } from "@/lib/grave";

type KartuMakamProps = { grave: GraveSummary | null; onClose: () => void };

export function KartuMakam({ grave, onClose }: KartuMakamProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (grave) dialogRef.current?.showModal();
  }, [grave]);

  // Next menyembunyikan halaman ini saat pindah ke makam, bukan membongkarnya. Dialog
  // harus ditutup sendiri supaya tidak ikut terbuka lagi waktu pengunjung kembali.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="judul-kartu"
      // Browser mengirim `close` belakangan. Kalau kartu lain sudah terbuka, abaikan.
      onClose={(event) => !event.currentTarget.open && onClose()}
      // Isi kartu menutupi seluruh dialog, jadi klik yang sampai ke sini berasal dari luar.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="kartu m-auto max-h-[calc(100dvh-32px)] w-[min(440px,calc(100vw-32px))] overflow-y-auto rounded-[18px_24px_16px_26px] border-4 border-tinta bg-kertas text-tinta backdrop:bg-tinta/50"
    >
      {grave && (
        <div className="p-6">
          <div className="flex items-center gap-4">
            <Aset name={`nisan-${grave.model}`} className="-mx-3 h-auto w-28 shrink-0" />
            <div className="min-w-0">
              <h2 id="judul-kartu" className="text-2xl wrap-anywhere">
                {grave.title}
              </h2>
              <p className="mt-1 wrap-anywhere">Ide milik {grave.ownerName}</p>
            </div>
          </div>
          <p className="my-4 font-judul text-xl leading-snug font-medium wrap-anywhere">
            {grave.epitaph}
          </p>
          <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt>Dicetuskan</dt>
            <dd className="font-bold">{formatDate(grave.bornOn)}</dd>
            <dt>Meninggal</dt>
            <dd className="font-bold">{formatDate(grave.diedOn)}</dd>
            <dt>Sebab</dt>
            <dd className="font-bold">{CAUSE_LABELS[grave.cause]}</dd>
            <dt>Diambil</dt>
            <dd className="font-bold">
              {grave.revivalCount === 0 ? "belum ada" : `${grave.revivalCount} orang`}
            </dd>
          </dl>
          <div className="flex flex-wrap gap-3">
            <Link href={`/makam/${grave.id}`} prefetch className={tombolClass()}>
              Gali makam ini
            </Link>
            <Tombol variant="secondary" onClick={close}>
              Tutup
            </Tombol>
          </div>
        </div>
      )}
    </dialog>
  );
}

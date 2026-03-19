"use client";

import { Button, Input } from "@heroui/react";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { User } from "@/lib/types";

interface ProfileSettingsFormProps {
  user: User | null;
  copy: Dictionary["dashboard"];
}

export function ProfileSettingsForm({ user, copy }: ProfileSettingsFormProps) {
  return (
    <form className="grid gap-4 sm:grid-cols-2">
      {/* Нужна ручка для "обновления профиля пользователя (displayName/username/email/country)". В сервисе "Auth". */}
      <Input
        label={copy.formDisplayName}
        labelPlacement="outside"
        defaultValue={user?.displayName ?? ""}
      />
      <Input
        label={copy.formUsername}
        labelPlacement="outside"
        defaultValue={user?.username ?? ""}
      />
      <Input
        label={copy.formEmail}
        type="email"
        labelPlacement="outside"
        defaultValue={user?.email ?? ""}
      />
      <Input
        label={copy.formCountry}
        labelPlacement="outside"
        defaultValue={user?.country ?? ""}
      />
      <div className="sm:col-span-2">
        <Button color="primary" radius="sm">
          {copy.formUpdateProfile}
        </Button>
      </div>
    </form>
  );
}

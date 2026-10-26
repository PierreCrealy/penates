<?php

namespace App\Enums;

enum SettingKey: string
{
    case AlertsOnExpiration = 'alerts_on_expiration';
    case ExpirationWarningDays = 'expiration_warning_days';
    case AlertsMails = 'alerts_mails';
}

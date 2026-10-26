<?php

namespace App\Notifications;

use App\Models\Alert;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Collection;

/**
 * Recapitulatif par mail des alertes levees lors d'un passage de alerts:check.
 * Envoyee a la demande aux adresses du parametre `alerts_mails`.
 */
class AlertsRaised extends Notification
{
    use Queueable;

    /**
     * @param  Collection<int, Alert>  $alerts
     */
    public function __construct(public Collection $alerts) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $message = (new MailMessage)
            ->subject(trans_choice('{1} :count nouvelle alerte|[2,*] :count nouvelles alertes', $this->alerts->count()))
            ->greeting('Bonjour,');

        foreach ($this->alerts as $alert) {
            $message->line("**{$alert->title}** — {$alert->content}");
        }

        return $message->action('Voir les alertes', route('alerts.index'));
    }
}

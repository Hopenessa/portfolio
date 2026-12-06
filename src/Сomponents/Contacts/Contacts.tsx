import emailjs from '@emailjs/browser';
import {
    ContactsSection,
    ContactsLinks,
    ContactsItem,
    ContactsLink, FormGroup, ContactsIntro, FormStatus, PrivacyNotice
} from "./Contacts.styles.ts";

import {Icon} from "../sprites/Icon.tsx";
import {Container} from "../Shared/Container.ts";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";
import {ContactsTitle, FormWrapper, FormLabel, Input, Textarea} from "./Contacts.styles.ts";
import {Button} from "../Shared/Button.ts";
import React, {ElementRef, useRef, useState} from "react";
import {useTypingPlaceholders} from "./useTypingPlaceholders.ts";
import {Theme} from "../../styles/Theme.ts";

const icons = [
    {
        id: "telegramSvg",
        label: "Telegram",
        url: "https://t.me/persik_redhead"
    },
    {
        id: "instagramSvg",
        label: "Instagram",
        url: "https://www.instagram.com/n.ekrasova/"
    },
    {
        id: "whatsappSvg",
        label: "WhatsApp",
        url: "https://wa.me/79957875078"
    },
    {
        id: "githubSvg",
        label: "GitHub",
        url: "https://github.com/Hopenessa"
    }
];


const keepFieldBelowMobileMenu = (target: EventTarget) => {
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (!window.matchMedia(Theme.media.mobile).matches) return;

    window.requestAnimationFrame(() => {
        if (document.activeElement !== target) return;
        const top = target.getBoundingClientRect().top;
        if (top < 76) window.scrollBy({top: top - 112, behavior: 'instant'});
    });
};

export default function Contacts(): JSX.Element {
    const form = useRef<ElementRef<'form'>>(null);
    const {placeholders, finishField} = useTypingPlaceholders(form);
    const sending = useRef(false);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.current || sending.current) return;

        const message = form.current.elements.namedItem('message') as HTMLTextAreaElement;
        message.setCustomValidity(message.value.trim() ? '' : 'Please enter a message.');
        if (!form.current.reportValidity()) return;

        sending.current = true;
        setStatus('sending');

        try {
            await emailjs.sendForm('service_wsckydz', 'template_l29kb6x', form.current, {
                publicKey: '8SZ6d6Z1Pek5Buu5Q',
            });
            setStatus('success');
            form.current?.reset();
        } catch {
            setStatus('error');
        } finally {
            sending.current = false;
        }
    }
    return (
        <ContactsSection data-section="contacts">
            <Container>
                    <FlexWrapper $direction="column">
                        <ContactsTitle tabIndex={-1} data-section-focus>Contact me</ContactsTitle>
                        <ContactsIntro>Have a project in mind? I’d love to hear about it. Use the form below or message me on Telegram, Instagram, or WhatsApp — whichever works best for you.</ContactsIntro>
                        <ContactsLinks>
                            {icons.map(({id, url, label}) => (
                                <ContactsItem key={id}>
                                    <ContactsLink href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                                        <Icon
                                            id={id}
                                            width={40}
                                            height={40}
                                            viewBox="0 0 16 16"
                                            iconHover="none"
                                            iconColor="#FFFFFF5F"
                                        />
                                        <span>{label}</span>
                                    </ContactsLink>
                                </ContactsItem>
                            ))}
                        </ContactsLinks>
                        <FormWrapper
                            ref={form}
                            onSubmit={sendEmail}
                            aria-busy={status === 'sending'}
                            onFocusCapture={event => keepFieldBelowMobileMenu(event.target)}
                            onInvalidCapture={event => keepFieldBelowMobileMenu(event.target)}
                            onInput={() => {
                                if (status === 'success' || status === 'error') setStatus('idle');
                            }}
                        >
                            <FormGroup>
                                <FormLabel htmlFor="contact-email">Email (required)</FormLabel>
                                <Input id="contact-email" type="email" autoComplete="email" placeholder={placeholders.email} onFocus={() => finishField('email')} onInput={() => finishField('email')} name="email" required readOnly={status === 'sending'}/>
                            </FormGroup>

                            <FormGroup>
                                <FormLabel htmlFor="contact-name">Name (optional)</FormLabel>
                                <Input id="contact-name" autoComplete="name" placeholder={placeholders.name} onFocus={() => finishField('name')} onInput={() => finishField('name')} name="name" readOnly={status === 'sending'}/>
                            </FormGroup>
                            <FormGroup>
                                <FormLabel htmlFor="contact-message">Message (required)</FormLabel>
                                <Textarea id="contact-message" placeholder={placeholders.message} onFocus={() => finishField('message')} onInput={() => finishField('message')} name="message" required readOnly={status === 'sending'} onChange={(event) => event.currentTarget.setCustomValidity('')}/>
                            </FormGroup>
                            <PrivacyNotice>
                                Your email, optional name, and message are sent via EmailJS to my Gmail inbox to respond to your enquiry. Read the <a href="./privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a> for storage details and privacy requests.
                            </PrivacyNotice>
                            <Button type="submit" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending…' : 'Send message'}
                            </Button>
                            <FormStatus role="status" aria-live="polite" aria-atomic="true" $isError={status === 'error'}>
                                {status === 'success' && 'Message sent successfully. Thank you for getting in touch!'}
                                {status === 'error' && 'Something went wrong. Please try again or contact me via Telegram or WhatsApp.'}
                            </FormStatus>
                        </FormWrapper>


                    </FlexWrapper>
            </Container>
        </ContactsSection>
    );
}



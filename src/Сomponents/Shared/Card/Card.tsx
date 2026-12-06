import {useRef, useState, useId, useEffect} from "react";
import {createPortal} from "react-dom";

type ProjectCardProps = {
    featured?: boolean;
    id: string;
    image: string;
    title: string;
    description: string;
    techStack?: string;
    liveUrl: string;
    codeUrl: string;
    liveLabel?: string;
    codeLabel?: string;
    codeNote?: string;
    highlight: string;
    caseStudy: {challenge: string; work: string; result: string};
};

import {
    CardSection,
    CardImage,
    CardBody,
    CardTitle,
    CardText,
    CardLinks,
    CardLink,
    ImageLink, CardRole, CardHighlight, ProjectDetails, StudyText, ProjectDialog, DialogHeader, DialogClose
} from "./Card.styles.ts";

import {Icon} from "../../sprites/Icon.tsx";

export const Card = ({
                         featured = false,
                         id,
                         image,
                         title,
                         description,
                         techStack,
                         liveUrl,
                         codeUrl,
                         liveLabel = "Live Preview",
                         codeLabel = "View Code",
                         codeNote,
                         highlight,
                         caseStudy
                     }: ProjectCardProps): JSX.Element => {
    const [detailsOpen, setDetailsOpen] = useState(false);
    return (
        <>
        <CardSection id={id} tabIndex={-1} aria-labelledby={`${id}-title`} $featured={featured}>
            <ImageLink  href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer">
            <CardImage src={image} alt={`${title} website preview`} loading="lazy" decoding="async" width={1280} height={720}/>

            </ImageLink>

            <CardBody>
                <CardTitle id={`${id}-title`}>{title}</CardTitle>
                <CardRole>Design & Development</CardRole>
                <CardHighlight>{highlight}</CardHighlight>
                <ProjectDetails type="button" aria-haspopup="dialog" aria-label={`Explore ${title}`} onClick={() => setDetailsOpen(true)}>Explore the project →</ProjectDetails>

                <CardLinks>
                    <CardLink href={liveUrl} target="_blank" rel="noopener noreferrer">
                        <Icon id="linkSvg" width={20} height={20} viewBox="0 0 16 16" iconColor="#ff9200" iconHover="none"/>
                        {liveLabel}
                    </CardLink>

                    <CardLink href={codeUrl} target="_blank" rel="noopener noreferrer" title={codeNote}>
                        <Icon id="githubSvg" width={20} height={20} viewBox="0 0 16 16" iconColor="#ff9200" iconHover="none"/>
                        {codeLabel}
                    </CardLink>
                </CardLinks>
            </CardBody>
        </CardSection>
        {detailsOpen && <ProjectOverview title={title} description={description} caseStudy={caseStudy} techStack={techStack} onClose={() => setDetailsOpen(false)} />}
        </>
    );
};

function ProjectOverview({title, description, caseStudy, techStack, onClose}: Pick<ProjectCardProps, 'title' | 'description' | 'caseStudy' | 'techStack'> & {onClose: () => void}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    useEffect(() => {
        const element = dialog.current;
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement as HTMLElement | null;
        element?.showModal();
        document.body.style.overflow = 'hidden';
        return () => {
            element?.close();
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus({preventScroll: true});
        };
    }, []);

    return createPortal(
        <ProjectDialog ref={dialog} aria-labelledby={titleId} onCancel={event => {event.preventDefault(); onClose();}} onClick={event => {
            if (event.target !== event.currentTarget) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
        }}>
            <DialogHeader>
                <CardTitle id={titleId}>{title}</CardTitle>
                <DialogClose type="button" onClick={onClose} aria-label="Close project details" autoFocus>×</DialogClose>
            </DialogHeader>
            <CardRole>Design & Development</CardRole>
            <CardText>{description}</CardText>
            <StudyText><strong>The brief</strong>{caseStudy.challenge}</StudyText>
            <StudyText><strong>My contribution</strong>{caseStudy.work}</StudyText>
            <StudyText><strong>The result</strong>{caseStudy.result}</StudyText>
            {techStack && <StudyText><strong>Tech stack</strong>{techStack}</StudyText>}
        </ProjectDialog>, document.body
    );
}

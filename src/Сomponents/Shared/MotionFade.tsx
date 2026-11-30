import {Fade} from 'react-awesome-reveal';
import type {ComponentProps} from 'react';
import {useReducedMotion} from './useReducedMotion.ts';

export function MotionFade(props: ComponentProps<typeof Fade>) {
    const reducedMotion = useReducedMotion();
    if (reducedMotion) {
        return props.style
            ? <div style={props.style}>{props.children}</div>
            : <>{props.children}</>;
    }
    return <Fade {...props} />;
}

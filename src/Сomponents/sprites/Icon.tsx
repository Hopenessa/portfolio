import sprite from "../../assets/images/IconSprite.svg";
import styled, {css} from "styled-components";


type IconProps = {
    id: string;
    width: number;
    height: number;
    viewBox: string;

    iconColor: string;
    iconHover: "none" | "visible";
};

type IconStyledProps = {
    $iconColor: string;
    $iconHover: "none" | "visible";
}

export const Icon = ({id, width = 150, height = 150, viewBox, iconColor, iconHover}: IconProps) => {
    return (
        <StyledSvg width={width} height={height} viewBox={viewBox} $iconColor={iconColor} $iconHover={iconHover}>
            <use href={`${sprite}#${id}`}/>  {/*на старых браузерах все равно потребуется xlinkHref*/}
        </StyledSvg>
    );
};


const StyledSvg = styled.svg<IconStyledProps>`
    ${({ $iconColor }) => `color: ${$iconColor || "#FFFFFF3F"};`}

    ${({$iconHover}) => $iconHover === "visible" && css`
        transition: color 0.2s ease, transform 0.3s ease;
        transform-origin: center;

        &:hover {
            color: #ff9200;
            transform: scale(1.3);
        }
    `}
`;

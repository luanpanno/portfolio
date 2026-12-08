import styled from 'styled-components';

export const Container = styled.dialog`
  width: min(640px, calc(100% - 2 * var(--page-gutter)));
  max-height: calc(100dvh - 2 * var(--page-gutter));
  margin: auto;
  padding: 0;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  background-color: ${(props) => props.theme.colors.background};
  color: ${(props) => props.theme.colors.text};
  overflow-y: auto;
  overscroll-behavior: contain;

  &::backdrop {
    background-color: ${(props) =>
      props.theme.mode === 'dark'
        ? 'rgba(0, 0, 0, 0.7)'
        : 'rgba(29, 26, 22, 0.45)'};
  }

  &[open] {
    animation: dialog-in 0.18s ease-out;
  }

  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 24px;
  }

  .content > img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    border-radius: 8px;
    object-fit: cover;
    background-color: ${(props) => props.theme.colors.surface};
    outline: 1px solid ${(props) => props.theme.colors.border};
    outline-offset: -1px;
  }

  .highlights {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-left: 18px;
    list-style: disc;
  }

  .highlights li::marker {
    color: ${(props) => props.theme.colors.muted};
  }

  .private {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${(props) => props.theme.colors.muted};
    font-size: 0.9375rem;
  }

  @media screen and (max-width: 480px) {
    .content {
      padding: 20px 16px;
    }
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;

  h3 {
    font-size: 1.375rem;
    letter-spacing: -0.015em;
  }

  p {
    color: ${(props) => props.theme.colors.muted};
  }

  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    min-height: 32px;
    padding: 0 12px;
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: 6px;
    color: ${(props) => props.theme.colors.muted};
    font-size: 0.8125rem;
    font-weight: 500;
    transition:
      color 0.15s ease,
      border-color 0.15s ease;
  }

  @media (hover: hover) {
    button:hover {
      border-color: ${(props) => props.theme.colors.borderStrong};
      color: ${(props) => props.theme.colors.text};
    }
  }
`;

export const Details = styled.dl`
  border-top: 1px solid ${(props) => props.theme.colors.border};

  div {
    display: grid;
    grid-template-columns: 7rem minmax(0, 1fr);
    gap: 16px;
    padding: 10px 0;
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
  }

  dt {
    color: ${(props) => props.theme.colors.muted};
  }

  @media screen and (max-width: 480px) {
    div {
      grid-template-columns: minmax(0, 1fr);
      gap: 2px;
    }
  }
`;

export const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  list-style: none;

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 0;
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.colors.borderStrong};
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: text-decoration-color 0.15s ease;
  }

  a:hover {
    text-decoration-color: currentColor;
  }
`;

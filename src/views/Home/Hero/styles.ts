import styled from 'styled-components';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  img {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    object-fit: cover;
    background-color: ${(props) => props.theme.colors.surface};
  }

  h1 {
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.4;
  }

  p {
    color: ${(props) => props.theme.colors.muted};
  }

  .location {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.875rem;
  }
`;

export const Lead = styled.p`
  max-width: 24ch;
  font-size: clamp(2rem, 1.3rem + 3vw, 3rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-wrap: balance;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 8px;
    font-weight: 500;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      opacity 0.15s ease;
  }

  .primary {
    background-color: ${(props) => props.theme.colors.text};
    color: ${(props) => props.theme.colors.background};
  }

  .primary svg {
    transition: transform 0.15s ease;
  }

  .secondary {
    border: 1px solid ${(props) => props.theme.colors.borderStrong};
  }

  @media (hover: hover) {
    .primary:hover {
      opacity: 0.88;
    }

    .primary:hover svg {
      transform: translateX(2px);
    }

    .secondary:hover {
      border-color: ${(props) => props.theme.colors.text};
    }
  }

  @media screen and (max-width: 480px) {
    a {
      flex: 1 1 auto;
      justify-content: center;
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

  svg {
    flex-shrink: 0;
    color: ${(props) => props.theme.colors.muted};
  }
`;

import styled from 'styled-components';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 48px 0;

  .code {
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: ${(props) => props.theme.colors.muted};
    font-variant-numeric: tabular-nums;
  }

  h1 {
    font-size: clamp(1.75rem, 5vw, 2.5rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  p {
    max-width: 44ch;
    color: ${(props) => props.theme.colors.muted};
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;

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
`;

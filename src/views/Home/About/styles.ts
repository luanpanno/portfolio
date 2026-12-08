import styled from 'styled-components';

export const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 32px;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    gap: 2px;
  }

  dd {
    font-size: clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  dt {
    color: ${(props) => props.theme.colors.muted};
    font-size: 0.875rem;
    line-height: 1.4;
  }

  @media screen and (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 16px;
  }
`;

export const Text = styled.p`
  max-width: 62ch;
`;

export const Details = styled.dl`
  margin-top: 32px;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  div {
    display: grid;
    grid-template-columns: 9rem minmax(0, 1fr);
    gap: 16px;
    padding: 12px 0;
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

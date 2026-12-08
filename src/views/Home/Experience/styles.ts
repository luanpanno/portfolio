import styled from 'styled-components';

export const List = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 40px;
  list-style: none;
`;

export const Job = styled.li`
  max-width: 62ch;

  h3 {
    font-size: 1.0625rem;
    line-height: 1.4;
  }

  h3 a {
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.colors.borderStrong};
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: text-decoration-color 0.15s ease;
  }

  h3 a:hover {
    text-decoration-color: currentColor;
  }

  h3 .external {
    display: inline-block;
    margin-left: 2px;
    font-size: 0.875em;
    vertical-align: -0.05em;
    color: ${(props) => props.theme.colors.muted};
  }

  .meta,
  .about {
    color: ${(props) => props.theme.colors.muted};
    font-size: 0.9375rem;
  }

  .about {
    margin-top: 8px;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
    padding-left: 18px;
    list-style: disc;
  }

  .stack {
    margin-top: 12px;
    color: ${(props) => props.theme.colors.muted};
    font-size: 0.875rem;
  }

  li::marker {
    color: ${(props) => props.theme.colors.muted};
  }
`;

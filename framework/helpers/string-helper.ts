import { TemplateData } from 'types/template-data';

export function formatTemplate(template: string, templateData: TemplateData): string {
  for (const [key, value] of Object.entries(templateData)) {
    template = template.replace(`{${key}}`, String(value));
  }

  return template;
}

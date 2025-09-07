import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import type { IReadonlyTheme } from '@microsoft/sp-component-base';
import { initializeSchoolSearch } from './GetSchools';
require('./styling.css');
import * as strings from 'SchoolSearchWebPartStrings';

export interface ISchoolSearchWebPartProps {
  description: string;
}

export default class SchoolSearchWebPart extends BaseClientSideWebPart<ISchoolSearchWebPartProps> {

  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = '';
  private _scriptsReady: boolean = false;
  private _bootstrap: any; // Will hold the bootstrap object once loaded

  public render(): void {
    this.domElement.innerHTML = ''; // Clear previous content

    if (!this._scriptsReady) {
      this.domElement.innerHTML = `<div>Loading assets...</div>`;
      return;
    }
    
    // Pass the root element and the stored bootstrap object to the initialization function.
    initializeSchoolSearch(this.domElement, this._bootstrap);
  }

  protected async onInit(): Promise<void> {
    this._environmentMessage = await this._getEnvironmentMessage();
    
    try {
      // Load CSS and JS in parallel
      const [css, bootstrapModule] = await Promise.all([
        this._loadBootstrapCss(),
        this._loadBootstrapScript()
      ]);
      
      this._bootstrap = bootstrapModule; // Store the returned bootstrap module
      this._scriptsReady = true;
      this.render(); // Manually trigger a re-render now that everything is ready
    } catch (error) {
      console.error("Failed to load bootstrap assets in onInit.", error);
      this.domElement.innerHTML = `<div>Failed to load assets. Please check the console for details.</div>`;
    }
  }

  private _loadBootstrapCss(): Promise<void> {
    return new Promise((resolve, reject) => {
      const cssUrl = 'https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css';
      // Check if the CSS is already loaded
      if (document.querySelector(`link[href='${cssUrl}']`)) {
        return resolve();
      }
      const link = document.createElement('link');
      link.href = cssUrl;
      link.rel = 'stylesheet';
      link.onload = () => resolve();
      link.onerror = (error) => reject(error);
      document.head.appendChild(link);
    });
  }

  private _loadBootstrapScript(): Promise<any> {
    return new Promise((resolve, reject) => {
      if ((window as any).bootstrap) {
        return resolve((window as any).bootstrap);
      }
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js';
      script.async = true;
      script.onload = () => {
        // Resolve with the bootstrap object from the window
        resolve((window as any).bootstrap);
      };
      script.onerror = (error) => reject(error);
      document.head.appendChild(script);
    });
  }

  private _getEnvironmentMessage(): Promise<string> {
    if (!!this.context.sdks.microsoftTeams) {
      return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
        .then(context => {
          let environmentMessage: string = '';
          switch (context.app.host.name) {
            case 'Office':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
              break;
            case 'Outlook':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
              break;
            case 'Teams':
            case 'TeamsModern':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
              break;
            default:
              environmentMessage = strings.UnknownEnvironment;
          }
          return environmentMessage;
        });
    }
    return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }
    this._isDarkTheme = !!currentTheme.isInverted;
    const { semanticColors } = currentTheme;
    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}

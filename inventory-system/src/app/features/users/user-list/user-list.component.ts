import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { UserService } from '../../../core/services/user/user.service';

ModuleRegistry.registerModules([AllCommunityModule]);

interface UserRow {
  id?: string;
  username?: string;
  designation?: string;
  createdAt?: string | Date;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, AgGridModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: UserRow[] = [];
  rowData: UserRow[] = [];
  loading = true;
  errorMessage = '';

  rowSelection = 'single' as const;
  defaultColDef: ColDef = {
    flex: 1,
    sortable: true,
    filter: true,
    resizable: true,
    minWidth: 140,
    menuTabs: ['generalMenuTab', 'columnsMenuTab'],
    floatingFilter: true,
    filterParams: {
      buttons: ['reset'],
      applyMiniFilterWhileTyping: true,
      showTooltips: true,
    }
  };

  columnDefs: ColDef[] = [
    {
      field: 'username',
      headerName: 'Username',
      cellStyle: { fontWeight: '700' }
    },
    {
      field: 'designation',
      headerName: 'Designation'
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      valueFormatter: ({ value }) => {
        if (!value) {
          return '-';
        }

        const date = value instanceof Date ? value : new Date(value);
        return isNaN(date.getTime())
          ? '-'
          : date.toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
      }
    }
  ];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.userService.getUsers().subscribe({
      next: (res) => {
        const items = Array.isArray(res) ? res : res?.users ?? res?.data ?? [];
        this.users = items;
        this.rowData = items;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading users', err);
        this.errorMessage = 'Unable to load users right now.';
        this.loading = false;
      }
    });
  }
}

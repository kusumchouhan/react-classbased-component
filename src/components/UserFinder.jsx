import { Fragment,Component } from 'react';

import Users from './Users';
import classes from './UserFinder.module.css';
import UsersContext from '../store/users-context.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';


class UserFinder extends Component
{
  static contextType = UsersContext;

  constructor()
  {
    super();
    this.state = {
      filteredUsers:[],
      searchTerm:''
    }
  }

  componentDidMount()
  {
    this.setState({filteredUsers:this.context.users});
  }

  searchChangeHandler(event)
  {
    this.setState({
      searchTerm:event.target.value
    });
  }

  componentDidUpdate(prevProps,prevState)
  {
    if(prevState.searchTerm !== this.state.searchTerm)
    {
      this.setState({
        filteredUsers:this.context.users.filter((user) => 
          user.name.includes(this.state.searchTerm.toUpperCase().charAt(0)+this.state.searchTerm.slice(1))
        ),
      });
    }
  }

  render()
  {
    return (
      <Fragment>
        <div className={classes.finder}>
          <input type='search' onChange={this.searchChangeHandler.bind(this)} />
        </div>
        <ErrorBoundary>
          <Users users={this.state.filteredUsers} />
        </ErrorBoundary>
      </Fragment>
    );
  }
}

export default UserFinder;
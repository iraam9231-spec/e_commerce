import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private searchService: SearchService) {}

  @Get()
  searchAll(@Query('q') q: string, @Query('type') type?: string) {
    return this.searchService.searchAll(q, type);
  }

  @Get('pins')
  searchPins(@Query('q') q: string, @Query('category') category?: string) {
    return this.searchService.searchPins(q, 20, category);
  }

  @Get('products')
  searchProducts(
    @Query('q') q: string,
    @Query('min') min?: string,
    @Query('max') max?: string,
  ) {
    return this.searchService.searchProducts(
      q, 20,
      min ? parseFloat(min) : undefined,
      max ? parseFloat(max) : undefined,
    );
  }

  @Get('users')
  searchUsers(@Query('q') q: string) {
    return this.searchService.searchUsers(q);
  }

  @Get('boards')
  searchBoards(@Query('q') q: string) {
    return this.searchService.searchBoards(q);
  }

  @Get('suggestions')
  getSuggestions(@Query('q') q: string) {
    return this.searchService.getSuggestions(q);
  }
}
